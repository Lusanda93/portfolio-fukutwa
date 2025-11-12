import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Upload, Camera, FileText, Loader2, Download, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import NextPageButton from "@/components/NextPageButton";

export default function About() {
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [uploadingResume, setUploadingResume] = useState(false);
  const queryClient = useQueryClient();

  const { data: profiles = [], isLoading } = useQuery({
    queryKey: ['userProfiles'],
    queryFn: () => base44.entities.UserProfile.list(),
  });

  const profileRecord = profiles[0];
  const profile = profileRecord || {};

  const updateOrCreateProfile = async (data) => {
    if (profileRecord?.id) {
      await base44.entities.UserProfile.update(profileRecord.id, data);
    } else {
      await base44.entities.UserProfile.create(data);
    }
    await queryClient.invalidateQueries({ queryKey: ['userProfiles'] });
  };

  const handlePhotoSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file (JPG, PNG, etc.)');
      e.target.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image must be less than 5MB');
      e.target.value = '';
      return;
    }

    setUploadingPhoto(true);
    
    try {
      const { file_url } = await base44.integrations.Core.UploadFile({ file });
      await updateOrCreateProfile({ profile_photo_url: file_url });
      toast.success('Profile photo uploaded successfully!');
    } catch (error) {
      console.error('Photo upload error:', error);
      toast.error('Failed to upload photo. Please try again.');
    } finally {
      setUploadingPhoto(false);
      e.target.value = '';
    }
  };

  const handleResumeSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];
    
    if (!validTypes.includes(file.type)) {
      toast.error('Please select a PDF or DOCX file');
      e.target.value = '';
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      toast.error('Resume must be less than 10MB');
      e.target.value = '';
      return;
    }

    setUploadingResume(true);
    
    try {
      const { file_url } = await base44.integrations.Core.UploadFile({ file });
      await updateOrCreateProfile({ resume_url: file_url });
      toast.success('Resume uploaded successfully!');
    } catch (error) {
      console.error('Resume upload error:', error);
      toast.error('Failed to upload resume. Please try again.');
    } finally {
      setUploadingResume(false);
      e.target.value = '';
    }
  };

  const getResumeFileName = (url) => {
    if (!url) return 'Resume';
    const parts = url.split('/');
    const fileName = parts[parts.length - 1];
    return decodeURIComponent(fileName.split('?')[0]);
  };

  const handleDownloadResume = () => {
    if (profile.resume_url) {
      window.open(profile.resume_url, '_blank');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      
      {/* Header */}
      <section className="bg-white text-gray-900 py-32 px-6 relative overflow-hidden border-b border-gray-200">
        <div className="relative max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-6xl md:text-7xl font-bold mb-6">About Me</h1>
            <p className="text-2xl text-gray-600 font-light">
              My Journey from Technician to Team Leader
            </p>
          </motion.div>
        </div>
      </section>

      {/* Profile Section */}
      <section className="py-20 px-6 -mt-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-10 mb-20">
            
            {/* Photo Upload Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card className="card-hover border-border/50 bg-card/80 backdrop-blur-sm shadow-xl">
                <CardContent className="p-8">
                  <h3 className="text-xl font-bold text-foreground mb-4 text-center">Profile Photo</h3>
                  
                  <div className="relative group">
                    <div className="absolute -inset-3 bg-gradient-to-r from-primary/20 to-accent/20 rounded-[2rem] blur-2xl group-hover:blur-3xl transition-all duration-300 opacity-60" />
                    <div className="relative">
                      {profile.profile_photo_url ? (
                        <div className="relative">
                          <img
                            src={profile.profile_photo_url}
                            alt="Profile"
                            className="w-full aspect-square object-cover rounded-2xl shadow-2xl"
                          />
                          <div className="absolute top-3 right-3 bg-green-500 text-white rounded-full p-2 shadow-lg">
                            <CheckCircle className="w-5 h-5" />
                          </div>
                        </div>
                      ) : (
                        <div className="w-full aspect-square bg-gradient-to-br from-primary to-primary/80 rounded-2xl flex items-center justify-center shadow-2xl">
                          <Camera className="w-20 h-20 text-white/40" />
                        </div>
                      )}
                    </div>
                    
                    <div className="mt-6">
                      <input
                        id="photo-input"
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoSelect}
                        disabled={uploadingPhoto}
                        className="hidden"
                      />
                      <label htmlFor="photo-input">
                        <Button
                          disabled={uploadingPhoto}
                          type="button"
                          className="w-full bg-primary hover:bg-primary/90 text-white shadow-lg hover:shadow-xl transition-all hover:scale-105"
                          onClick={() => document.getElementById('photo-input').click()}
                        >
                          {uploadingPhoto ? (
                            <>
                              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                              Uploading...
                            </>
                          ) : (
                            <>
                              <Upload className="w-5 h-5 mr-2" />
                              {profile.profile_photo_url ? 'Change Photo' : 'Upload Photo'}
                            </>
                          )}
                        </Button>
                      </label>
                      
                      {profile.profile_photo_url && (
                        <p className="text-xs text-center text-muted-foreground mt-3">
                          Photo uploaded and saved
                        </p>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Resume Upload Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="md:col-span-2"
            >
              <Card className="card-hover border-border/50 bg-card/80 backdrop-blur-sm shadow-xl h-full">
                <CardContent className="p-8">
                  <h3 className="text-3xl font-bold text-foreground mb-6">Resume & Documents</h3>
                  
                  <input
                    id="resume-input"
                    type="file"
                    accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                    onChange={handleResumeSelect}
                    disabled={uploadingResume}
                    className="hidden"
                  />
                  
                  {profile.resume_url ? (
                    <div className="space-y-6">
                      {/* Resume Display */}
                      <div className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl border-2 border-green-200">
                        <div className="flex items-start gap-4">
                          <div className="w-16 h-16 bg-green-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                            <FileText className="w-8 h-8 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-2">
                              <p className="font-bold text-lg text-foreground">Resume Uploaded</p>
                              <CheckCircle className="w-5 h-5 text-green-600" />
                            </div>
                            <p className="text-sm text-muted-foreground break-all mb-3">
                              {getResumeFileName(profile.resume_url)}
                            </p>
                            <div className="flex flex-wrap gap-3">
                              <Button
                                onClick={handleDownloadResume}
                                className="bg-green-600 hover:bg-green-700 text-white shadow-md hover:shadow-lg transition-all"
                              >
                                <Download className="w-4 h-4 mr-2" />
                                Download Resume
                              </Button>
                              <a 
                                href={profile.resume_url} 
                                target="_blank" 
                                rel="noopener noreferrer"
                              >
                                <Button variant="outline" className="border-green-600 text-green-600 hover:bg-green-50">
                                  <FileText className="w-4 h-4 mr-2" />
                                  View in Browser
                                </Button>
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Replace Resume Button */}
                      <label htmlFor="resume-input">
                        <Button
                          disabled={uploadingResume}
                          type="button"
                          variant="outline"
                          className="w-full border-2 border-dashed hover:bg-muted/30 hover:border-primary/50"
                          onClick={() => document.getElementById('resume-input').click()}
                        >
                          {uploadingResume ? (
                            <>
                              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                              Uploading New Resume...
                            </>
                          ) : (
                            <>
                              <Upload className="w-5 h-5 mr-2" />
                              Replace Resume
                            </>
                          )}
                        </Button>
                      </label>
                    </div>
                  ) : (
                    <label htmlFor="resume-input">
                      <div 
                        className="flex flex-col items-center justify-center gap-6 p-16 border-2 border-dashed border-border rounded-2xl hover:bg-muted/30 hover:border-primary/50 transition-all cursor-pointer"
                      >
                        {uploadingResume ? (
                          <>
                            <Loader2 className="w-16 h-16 text-primary animate-spin" />
                            <p className="text-foreground font-semibold text-lg">Uploading resume...</p>
                          </>
                        ) : (
                          <>
                            <FileText className="w-16 h-16 text-primary/60" />
                            <div className="text-center">
                              <p className="text-foreground font-semibold text-xl mb-2">Upload Your Resume</p>
                              <p className="text-muted-foreground">PDF or DOCX format (max 10MB)</p>
                            </div>
                            <Button 
                              type="button"
                              className="bg-primary hover:bg-primary/90 px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all hover:scale-105"
                              onClick={() => document.getElementById('resume-input').click()}
                            >
                              <Upload className="w-5 h-5 mr-2" />
                              Choose File
                            </Button>
                          </>
                        )}
                      </div>
                    </label>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Card className="border-border/50 bg-card/80 backdrop-blur-sm shadow-xl">
              <CardContent className="p-12 md:p-16">
                <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-8">My Story</h2>
                
                <div className="prose prose-lg max-w-none space-y-6 text-muted-foreground leading-relaxed">
                  <p className="leading-relaxed text-lg">
                    Hi, I'm <span className="font-semibold text-foreground">Lusanda Fukutwa</span> — a thoughtful builder of connections, both technical and human.
                  </p>

                  <p className="leading-relaxed text-lg">
                    I believe technology should feel accessible and serve communities. My work blends precision engineering 
                    with thoughtful leadership to create infrastructure that empowers and connects people.
                  </p>

                  <p className="leading-relaxed text-lg">
                    With a background in <span className="font-semibold text-foreground">Electrical Engineering (N1-N6)</span> and hands-on 
                    experience in WiFi installation and network systems, I've built my career from the ground up—literally, from the 
                    streets of Khayelitsha to leading technical teams at TooMuchWifi.
                  </p>

                  <p className="leading-relaxed text-lg">
                    I've worked on projects ranging from complex WiFi installations to fault-finding in electrical systems, 
                    always guided by <span className="font-semibold text-foreground">integrity, safety awareness, and a commitment to excellence</span>. 
                    In 2022, I was recognized with the <span className="font-bold text-primary">Award of Integrity</span> for 
                    my dedication to ethical work practices.
                  </p>

                  <p className="leading-relaxed text-lg">
                    Recently, I expanded my skill set through the <span className="font-semibold text-foreground">CAPACITI AI Bootcamp</span>, 
                    where I learned prompt engineering, machine learning workflows, and AI solution design. This journey has opened 
                    new doors to merge my technical foundation with cutting-edge AI technologies.
                  </p>

                  <p className="leading-relaxed text-lg">
                    I'm passionate about <span className="font-semibold text-foreground">mentoring</span>, having trained and guided new technicians 
                    for long-term success. I believe in lifting others as I climb, creating opportunities for growth in my community.
                  </p>

                  <p className="leading-relaxed text-lg">
                    When I'm not installing networks or coding AI solutions, you'll find me exploring new technologies, 
                    reading about innovation in connectivity, and thinking about how to make technology more accessible 
                    to underserved communities.
                  </p>

                  <p className="leading-relaxed font-semibold text-primary text-2xl mt-8">
                    I'm always learning, always growing — and I love collaborating with others who share that spirit.
                  </p>

                  <p className="leading-relaxed text-2xl text-foreground font-light italic mt-6">
                    Let's build something meaningful together.
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
      <NextPageButton currentPageName="About" />
    </div>
  );
}

import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  GraduationCap, Car, Cpu, Briefcase, Upload, FileText, 
  Image as ImageIcon, X, ChevronDown, ChevronUp, Plus, Loader2, Shield 
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import NextPageButton from "@/components/NextPageButton";

export default function Education() {

  const [expandedQualification, setExpandedQualification] = useState(null);
  const [showUploadDialog, setShowUploadDialog] = useState(false);
  const [selectedQualification, setSelectedQualification] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadData, setUploadData] = useState({
    title: "",
    description: "",
    file: null
  });

  const queryClient = useQueryClient();

  const { data: certificates = [], isLoading } = useQuery({
    queryKey: ['certificates'],
    queryFn: () => base44.entities.Certificate.list('-created_date'),
  });

  const createCertificateMutation = useMutation({
    mutationFn: (data) => base44.entities.Certificate.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['certificates'] });
      toast.success('Certificate uploaded successfully');
      setShowUploadDialog(false);
      setUploadData({ title: "", description: "", file: null });
    },
  });

  const deleteCertificateMutation = useMutation({
    mutationFn: (id) => base44.entities.Certificate.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['certificates'] });
      toast.success('Certificate deleted');
    },
  });

  const qualifications = [
    {
      id: "N1-N6 Electrical Engineering",
      title: "N1–N6 Electrical Engineering Certificates",
      icon: GraduationCap,
      description: "Completed coursework in electrical systems, engineering principles, and technical applications.",
      color: "from-blue-500 to-indigo-600"
    },
    {
      id: "N+ AND A+ Completion Certificate",
      title: "N+ AND A+ Completion Certificate",
      icon: Cpu,
      description: "Network and hardware certification demonstrating proficiency in IT systems and infrastructure.",
      color: "from-cyan-500 to-blue-600"
    },
    {
      id: "Heights & Safety Certificate",
      title: "Heights & Safety Certificate",
      icon: Shield,
      description: "Safety certification for working at heights and adhering to workplace safety standards.",
      color: "from-orange-500 to-red-600"
    },
    {
      id: "CAPACITI AI Bootcamp",
      title: "CAPACITI AI Bootcamp",
      icon: Cpu,
      description: "Intensive training in AI technologies, prompt engineering, machine learning workflows, and solution design.",
      color: "from-purple-500 to-pink-600"
    },
    {
      id: "CAPACITI Professional Development",
      title: "CAPACITI Professional Development",
      icon: Briefcase,
      description: "Professional skills development including communication, leadership, and career advancement strategies.",
      color: "from-green-500 to-emerald-600"
    },
    {
      id: "Grade 12 Matric",
      title: "Grade 12 (Matric)",
      icon: GraduationCap,
      description: "South African National Senior Certificate.",
      color: "from-amber-500 to-orange-600"
    },
    {
      id: "Code 10 Driver's License",
      title: "Code 10 Driver's License (PrDP)",
      icon: Car,
      description: "Licensed for professional driving with a Public Driving Permit.",
      color: "from-red-500 to-rose-600"
    }
  ];

  const handleUpload = async () => {
    if (!uploadData.file || !uploadData.title) {
      toast.error('Please provide a title and select a file');
      return;
    }

    setUploading(true);
    try {
      const { file_url } = await base44.integrations.Core.UploadFile({ file: uploadData.file });
      
      await createCertificateMutation.mutateAsync({
        qualification: selectedQualification,
        title: uploadData.title,
        description: uploadData.description,
        file_url: file_url,
        file_type: uploadData.file.type
      });
    } catch (error) {
      toast.error('Failed to upload certificate');
    }
    setUploading(false);
  };

  const getCertificatesForQualification = (qualificationId) => {
    return certificates.filter(cert => cert.qualification === qualificationId);
  };

  const toggleQualification = (qualificationId) => {
    setExpandedQualification(expandedQualification === qualificationId ? null : qualificationId);
  };

  const openUploadDialog = (qualificationId) => {
    setSelectedQualification(qualificationId);
    setShowUploadDialog(true);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* Header */}
      <section className="bg-white text-gray-900 py-32 px-6 relative overflow-hidden border-b border-gray-200">
        <div className="relative max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Education & Certificates</h1>
            <p className="text-xl text-gray-600">
              Academic qualifications and professional certifications
            </p>
          </motion.div>
        </div>
      </section>

      {/* Qualifications */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto space-y-6">
          {qualifications.map((qualification, index) => {
            const qualCertificates = getCertificatesForQualification(qualification.id);
            const isExpanded = expandedQualification === qualification.id;

            return (
              <motion.div
                key={qualification.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="border-border/50 hover:shadow-lg transition-shadow duration-300 overflow-hidden">
                  <CardHeader 
                    className="cursor-pointer hover:bg-muted/30 transition-colors"
                    onClick={() => toggleQualification(qualification.id)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${qualification.color} flex items-center justify-center flex-shrink-0`}>
                          <qualification.icon className="w-7 h-7 text-white" />
                        </div>
                        <div>
                          <CardTitle className="text-xl md:text-2xl text-foreground mb-1">
                            {qualification.title}
                          </CardTitle>
                          <p className="text-sm text-muted-foreground">{qualification.description}</p>
                          {qualCertificates.length > 0 && (
                            <p className="text-sm text-primary font-medium mt-1">
                              {qualCertificates.length} certificate{qualCertificates.length !== 1 ? 's' : ''} uploaded
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            openUploadDialog(qualification.id);
                          }}
                          className="bg-primary hover:bg-primary/90"
                        >
                          <Plus className="w-4 h-4 mr-1" />
                          Upload
                        </Button>
                        {isExpanded ? (
                          <ChevronUp className="w-6 h-6 text-primary" />
                        ) : (
                          <ChevronDown className="w-6 h-6 text-primary" />
                        )}
                      </div>
                    </div>
                  </CardHeader>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <CardContent className="border-t border-border pt-6">
                          {qualCertificates.length > 0 ? (
                            <div>
                              <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                                <FileText className="w-4 h-4 text-primary" />
                                View Certificates
                              </h4>
                              <div className="grid md:grid-cols-2 gap-4">
                                {qualCertificates.map((cert) => (
                                  <div key={cert.id} className="group relative border border-border rounded-lg p-4 hover:border-primary transition-colors">
                                    <div className="flex items-start gap-3">
                                      <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                                        {cert.file_type?.includes('image') ? (
                                          <ImageIcon className="w-5 h-5 text-primary" />
                                        ) : (
                                          <FileText className="w-5 h-5 text-primary" />
                                        )}
                                      </div>
                                      <div className="flex-1 min-w-0">
                                        <h4 className="font-semibold text-foreground mb-1">{cert.title}</h4>
                                        {cert.description && (
                                          <p className="text-sm text-muted-foreground mb-2">{cert.description}</p>
                                        )}
                                        <div className="flex gap-2">
                                          <a href={cert.file_url} target="_blank" rel="noopener noreferrer">
                                            <Button size="sm" variant="outline" className="text-xs border-primary text-primary">
                                              View
                                            </Button>
                                          </a>
                                          <Button
                                            size="sm"
                                            variant="ghost"
                                            onClick={() => deleteCertificateMutation.mutate(cert.id)}
                                            className="text-xs text-red-600 hover:text-red-700 hover:bg-red-50"
                                          >
                                            <X className="w-3 h-3 mr-1" />
                                            Delete
                                          </Button>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          ) : (
                            <div className="text-center py-8">
                              <FileText className="w-12 h-12 text-muted-foreground/40 mx-auto mb-3" />
                              <p className="text-muted-foreground mb-4">No certificates uploaded yet</p>
                              <Button
                                onClick={() => openUploadDialog(qualification.id)}
                                variant="outline"
                                className="border-primary text-primary"
                              >
                                <Plus className="w-4 h-4 mr-2" />
                                Upload First Certificate
                              </Button>
                            </div>
                          )}
                        </CardContent>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Upload Dialog */}
      <Dialog open={showUploadDialog} onOpenChange={setShowUploadDialog}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-2xl text-foreground">Upload Certificate</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4 pt-4">
            <div>
              <Label htmlFor="cert-title" className="text-foreground">Certificate Title *</Label>
              <Input
                id="cert-title"
                value={uploadData.title}
                onChange={(e) => setUploadData({...uploadData, title: e.target.value})}
                placeholder="e.g., N1 Certificate"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="cert-description" className="text-foreground">Description (Optional)</Label>
              <Textarea
                id="cert-description"
                value={uploadData.description}
                onChange={(e) => setUploadData({...uploadData, description: e.target.value})}
                placeholder="Add any additional details..."
                className="mt-1 h-20"
              />
            </div>

            <div>
              <Label htmlFor="cert-file" className="text-foreground">Certificate File *</Label>
              <div className="mt-2">
                <Label htmlFor="cert-file" className="cursor-pointer">
                  <div className="flex flex-col items-center justify-center gap-3 p-8 border-2 border-dashed border-primary rounded-lg hover:bg-muted/5 transition-colors">
                    {uploadData.file ? (
                      <>
                        <FileText className="w-10 h-10 text-foreground" />
                        <p className="text-sm text-foreground font-medium">{uploadData.file.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {(uploadData.file.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </>
                    ) : (
                      <>
                        <Upload className="w-10 h-10 text-primary" />
                        <div className="text-center">
                          <p className="text-sm text-foreground font-medium">Click to upload file</p>
                          <p className="text-xs text-muted-foreground mt-1">PDF or Image (JPG, PNG)</p>
                        </div>
                      </>
                    )}
                  </div>
                </Label>
                <Input
                  id="cert-file"
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={(e) => setUploadData({...uploadData, file: e.target.files[0]})}
                  className="hidden"
                />
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                onClick={() => setShowUploadDialog(false)}
                variant="outline"
                className="flex-1"
                disabled={uploading}
              >
                Cancel
              </Button>
              <Button
                onClick={handleUpload}
                className="flex-1 bg-primary hover:bg-primary/90"
                disabled={uploading || !uploadData.file || !uploadData.title}
              >
                {uploading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Uploading...
                  </>
                ) : (
                  <>
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Certificate
                  </>
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
      <NextPageButton currentPageName="Education" />
    </div>
  );
}

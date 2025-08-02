
'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface Testimonial {
  id: string;
  customer_name: string;
  testimonial_text: string;
  avatar_url: string;
}

export default function TestimoniAdminPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState<Testimonial | null>(null);

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    const { data, error } = await supabase.from('testimonials').select('*');
    if (data) setTestimonials(data);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const customer_name = formData.get('customer_name') as string;
    const testimonial_text = formData.get('testimonial_text') as string;
    
    const testimonialData = { customer_name, testimonial_text };

    if (isEditing && currentTestimonial) {
      await supabase.from('testimonials').update(testimonialData).eq('id', currentTestimonial.id);
    } else {
      await supabase.from('testimonials').insert(testimonialData);
    }

    fetchTestimonials();
    setIsOpen(false);
    setIsEditing(false);
    setCurrentTestimonial(null);
  };

  const handleEdit = (testimonial: Testimonial) => {
    setCurrentTestimonial(testimonial);
    setIsEditing(true);
    setIsOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus testimoni ini?')) {
      await supabase.from('testimonials').delete().eq('id', id);
      fetchTestimonials();
    }
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Manajemen Testimoni</h1>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => { setIsEditing(false); setCurrentTestimonial(null); }}>Tambah Testimoni Baru</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{isEditing ? 'Edit Testimoni' : 'Tambah Testimoni Baru'}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="customer_name">Nama Pelanggan</Label>
                <Input id="customer_name" name="customer_name" defaultValue={currentTestimonial?.customer_name} required />
              </div>
              <div>
                <Label htmlFor="testimonial_text">Isi Testimoni</Label>
                <Textarea id="testimonial_text" name="testimonial_text" defaultValue={currentTestimonial?.testimonial_text} required />
              </div>
              <Button type="submit">{isEditing ? 'Simpan Perubahan' : 'Simpan Testimoni'}</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nama Pelanggan</TableHead>
                <TableHead>Testimoni</TableHead>
                <TableHead>Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {testimonials.map((testimonial) => (
                <TableRow key={testimonial.id}>
                  <TableCell>{testimonial.customer_name}</TableCell>
                  <TableCell>{testimonial.testimonial_text}</TableCell>
                  <TableCell className="space-x-2">
                    <Button variant="outline" size="sm" onClick={() => handleEdit(testimonial)}>Edit</Button>
                    <Button variant="destructive" size="sm" onClick={() => handleDelete(testimonial.id)}>Hapus</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

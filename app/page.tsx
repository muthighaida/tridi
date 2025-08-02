import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, ShoppingCart, Phone, MapPin, Menu, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { supabase } from "@/lib/supabaseClient";

// Fetch products from Supabase
async function getProducts() {
  const { data: products, error } = await supabase.from('products').select('*').limit(6);
  if (error) console.error('Error fetching products:', error);
  return products || [];
}

// Fetch testimonials from Supabase
async function getTestimonials() {
  const { data: testimonials, error } = await supabase.from('testimonials').select('*').limit(3);
  if (error) console.error('Error fetching testimonials:', error);
  return testimonials || [];
}

export default async function LandingPage() {
  const products = await getProducts();
  const testimonials = await getTestimonials();

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="container flex h-16 items-center justify-between px-4 md:px-6">
          <div className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-600">
              <ShoppingCart className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold">Toko Sembako</span>
          </div>

          <nav className="hidden md:flex items-center space-x-6">
            <Link href="#about" className="text-sm font-medium hover:text-green-600 transition-colors">
              Tentang Kami
            </Link>
            <Link href="#products" className="text-sm font-medium hover:text-green-600 transition-colors">
              Produk
            </Link>
            <Link href="#testimonials" className="text-sm font-medium hover:text-green-600 transition-colors">
              Testimoni
            </Link>
            <Link href="#contact" className="text-sm font-medium hover:text-green-600 transition-colors">
              Kontak
            </Link>
          </nav>

          <div className="flex items-center space-x-4">
            <Link href="/admin/login">
              <Button variant="ghost" className="hidden md:inline-flex">
                Admin Login
              </Button>
            </Link>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 md:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center text-center space-y-8">
            <div className="space-y-4 max-w-4xl">
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                Solusi Kebutuhan Pokok <span className="text-green-600">Terlengkap dan Terpercaya</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Menyediakan berbagai macam sembako berkualitas dengan harga terjangkau untuk memenuhi kebutuhan harian Anda.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="#products">
                <Button size="lg" className="px-8 bg-green-600 hover:bg-green-700">
                  Lihat Produk Kami
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>

            <div className="pt-8">
              <Image
                src="/placeholder.jpg"
                alt="Toko Sembako"
                width={800}
                height={400}
                className="rounded-lg shadow-2xl border"
              />
            </div>
          </div>
        </div>
      </section>
      
      {/* About Us Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">Tentang Kami</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Toko Sembako kami telah berdiri sejak tahun 2010, berkomitmen untuk menyediakan produk kebutuhan pokok berkualitas tinggi bagi masyarakat. Kami percaya bahwa akses mudah terhadap sembako yang baik adalah hak setiap keluarga.
            </p>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20">
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">Produk Unggulan Kami</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Berikut adalah beberapa produk pilihan yang paling diminati oleh pelanggan kami.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <Card key={product.id}>
                <CardHeader>
                  <Image 
                    src={product.image_url || '/placeholder.svg'} 
                    alt={product.name} 
                    width={400} 
                    height={250} 
                    className="rounded-t-lg object-cover w-full h-48"
                  />
                  <CardTitle className="pt-4">{product.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{product.description}</CardDescription>
                  <p className="text-lg font-semibold text-green-600 mt-4">Rp {product.price}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-gray-50">
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">Apa Kata Pelanggan Kami</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Kami bangga dapat melayani dan menjadi bagian dari kebahagiaan mereka.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id}>
                <CardContent className="pt-6">
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4">"{testimonial.testimonial_text}"</p>
                  <div className="flex items-center">
                    <Image
                      src={testimonial.avatar_url || '/placeholder-user.jpg'}
                      alt={testimonial.customer_name}
                      width={40}
                      height={40}
                      className="rounded-full mr-3"
                    />
                    <div>
                      <p className="font-semibold">{testimonial.customer_name}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer (Contact Section) */}
      <footer id="contact" className="bg-gray-900 text-white py-16">
        <div className="container px-4 md:px-6 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Hubungi Kami</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
                Kami siap melayani Anda. Kunjungi toko kami atau hubungi kami melalui telepon.
            </p>
            <div className="flex flex-col md:flex-row justify-center items-center gap-8">
                <div className="flex items-center gap-4">
                    <MapPin className="h-8 w-8 text-green-400"/>
                    <div>
                        <h3 className="font-semibold text-lg">Alamat Toko</h3>
                        <p className="text-gray-400">Jl. Merdeka No. 123, Jakarta Pusat</p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <Phone className="h-8 w-8 text-green-400"/>
                    <div>
                        <h3 className="font-semibold text-lg">Telepon</h3>
                        <p className="text-gray-400">(021) 123-4567</p>
                    </div>
                </div>
            </div>
             <div className="border-t border-gray-800 mt-12 pt-8">
                <p className="text-gray-400 text-sm">© {new Date().getFullYear()} Toko Sembako. All rights reserved.</p>
            </div>
        </div>
      </footer>
    </div>
  )
}
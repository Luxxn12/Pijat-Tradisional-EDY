"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Sparkles, Heart, Shield, Clock, MapPin, Phone } from "lucide-react"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

function AnimatedSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default function Home() {
  const currentYear = new Date().getFullYear()

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-secondary/40">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 pb-24 pt-28 md:pt-32">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -left-32 top-0 h-80 w-80 bg-primary/10 blur-3xl" />
          <div className="absolute -right-32 bottom-10 h-96 w-96 bg-accent/20 blur-3xl" />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/10" />
        </div>

        <div className="container max-w-6xl mx-auto grid items-center gap-12 md:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-primary"
            >
              <Sparkles className="h-4 w-4" />
              <span className="text-sm font-semibold">Terapis Profesional Berpengalaman</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-5xl md:text-7xl font-semibold leading-[1.05] text-balance"
            >
              Rasakan{" "}
              <span className="bg-gradient-to-r from-primary to-foreground bg-clip-text text-transparent">
                relaksasi total
              </span>{" "}
              & kesembuhan alami
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl"
            >
              Pijat tradisional premium untuk meredakan pegal, mengurai stress, dan mengembalikan energi tubuh Anda
              dengan sentuhan terapis berpengalaman dan bersertifikat.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-3 sm:gap-4"
            >
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-primary to-foreground text-primary-foreground shadow-lg shadow-primary/20 text-base md:text-lg px-6 md:px-8 py-5 h-auto"
              >
                <Link
                  href="https://wa.me/6282333583768?text=Halo%20saya%20ingin%20booking%20pijat"
                  className="flex items-center gap-2"
                >
                  Booking Sekarang
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="text-base md:text-lg px-6 md:px-8 py-5 h-auto border-2 bg-background/80 backdrop-blur"
              >
                <Link href="#layanan" className="flex items-center justify-center gap-2">
                  Lihat Layanan
                </Link>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="grid gap-4 sm:grid-cols-2"
            >
              <div className="rounded-2xl border border-primary/20 bg-primary/5 p-4 sm:p-5 flex items-start gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">WhatsApp</p>
                  <p className="text-lg font-semibold">082333583768</p>
                </div>
              </div>
              <div className="rounded-2xl border border-border/60 bg-card/80 backdrop-blur p-4 sm:p-5 flex items-start gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Jam Operasional</p>
                  <p className="text-lg font-semibold">17.30 - 23.00 WIB</p>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="relative"
          >
            <div className="absolute -inset-6 -z-10 bg-gradient-to-br from-primary/15 via-accent/20 to-transparent blur-2xl" />
            <div className="rounded-[28px] border border-border/70 bg-card/90 backdrop-blur-xl shadow-2xl overflow-hidden">
              <div className="relative">
                <img
                  src="/serene-spa-massage-stones-bamboo-natural-lighting.jpg"
                  alt="Spa background"
                  className="h-full w-full object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-background/80 p-4 shadow-lg border border-border/70">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-semibold text-primary">Terapis Senior</span>
                    <span className="text-muted-foreground">Terapis berpengalaman</span>
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-3 text-center text-xs sm:text-sm">
                    <div className="rounded-xl bg-accent/60 px-2 py-2">
                      <p className="font-semibold">Full Body</p>
                      <p className="text-white">Teknik tradisional</p>
                    </div>
                    <div className="rounded-xl bg-accent/60 px-2 py-2">
                      <p className="font-semibold">Refleksi</p>
                      <p className="text-white">Foot & hand</p>
                    </div>
                    <div className="rounded-xl bg-accent/60 px-2 py-2">
                      <p className="font-semibold">Relaksasi</p>
                      <p className="text-white">Aromaterapi</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="tentang" className="py-24 px-4">
        <div className="container max-w-6xl mx-auto">
          <div className="relative overflow-hidden rounded-[32px] border border-border/70 bg-card/90 backdrop-blur-xl p-8 md:p-12">
            <div className="pointer-events-none absolute -left-10 -top-10 h-48 w-48 rounded-full bg-primary/10 blur-3xl" />
            <div className="pointer-events-none absolute -right-10 -bottom-10 h-56 w-56 rounded-full bg-accent/20 blur-3xl" />

            <div className="grid items-center gap-10 md:grid-cols-2">
              <AnimatedSection>
                <div className="inline-flex items-center gap-2 rounded-full bg-accent/30 px-4 py-1.5 text-sm font-semibold text-primary mb-4">
                  Tentang Kami
                </div>
                <h2 className="text-4xl md:text-5xl font-semibold mb-4 text-balance">
                  Pengalaman & keahlian yang bisa Anda percaya
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Dengan terapis berpengalaman, Pijat Tradisional EDY sudah menjadi pilihan ribuan klien yang mencari
                  solusi alami untuk keluhan otot, stress, dan pemulihan energi.
                </p>
                <div className="grid gap-4">
                  {[
                    "Teknik pijat tradisional Indonesia dengan sentuhan modern",
                    "Terapis ahli yang memahami titik-titik penting tubuh",
                    "Fokus pada hasil nyata: pegal mereda, tidur lebih pulas, tubuh bugar kembali",
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-4 rounded-2xl bg-accent/40 p-4">
                      <div className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
                        {idx + 1}
                      </div>
                      <p className="text-base text-foreground leading-relaxed">{item}</p>
                    </div>
                  ))}
                </div>
              </AnimatedSection>

              <AnimatedSection>
                <div className="relative h-full">
                  <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/15 via-background to-accent/15 blur-2xl" />
                  <div className="flex h-full flex-col justify-between rounded-[26px] border border-border/70 bg-card/90 p-6 shadow-2xl">
                    <div className="grid gap-4">
                      <div className="rounded-2xl bg-primary/10 px-4 py-3">
                        <p className="text-sm text-muted-foreground">Fokus</p>
                        <p className="text-lg font-semibold text-foreground">Kenyamanan & pemulihan tubuh</p>
                      </div>
                      <div className="rounded-2xl bg-accent/40 px-4 py-3">
                        <p className="text-sm text-muted-foreground">Pendekatan</p>
                        <p className="text-lg font-semibold text-foreground">Teknik tradisional + sentuhan modern</p>
                      </div>
                    </div>
                    <div className="mt-6 grid grid-cols-3 gap-3 text-center text-xs sm:text-sm">
                      <div className="rounded-xl bg-primary/10 px-2 py-3">
                        <p className="font-semibold text-primary">Full Body</p>
                        <p className="text-muted-foreground">Tekanan sesuai</p>
                      </div>
                      <div className="rounded-xl bg-accent/50 px-2 py-3">
                        <p className="font-semibold text-foreground">Refleksi</p>
                        <p className="text-muted-foreground">Kaki & tangan</p>
                      </div>
                      <div className="rounded-xl bg-primary/10 px-2 py-3">
                        <p className="font-semibold text-primary">Relaksasi</p>
                        <p className="text-muted-foreground">Aromaterapi</p>
                      </div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="manfaat" className="py-24 px-4 bg-secondary/30">
        <div className="container max-w-6xl mx-auto">
          <AnimatedSection className="text-center mb-14">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-primary mb-4">
              <span className="text-sm font-semibold">Manfaat</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-semibold mb-4 text-balance">Mengapa memilih pijat tradisional?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
              Manfaat holistik yang bekerja pada tubuh, pikiran, dan kualitas tidur Anda.
            </p>
          </AnimatedSection>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Heart,
                title: "Meredakan stress",
                description: "Tekanan menurun, tubuh terasa ringan, pikiran lebih jernih",
              },
              {
                icon: Sparkles,
                title: "Peredaran lancar",
                description: "Sirkulasi darah membaik sehingga energi pulih lebih cepat",
              },
              {
                icon: Shield,
                title: "Kurangi nyeri otot",
                description: "Melegakan pegal punggung, bahu, leher, hingga kaki",
              },
              {
                icon: Clock,
                title: "Tidur lebih nyenyak",
                description: "Relaksasi mendalam untuk tidur berkualitas setiap malam",
              },
            ].map((benefit, index) => (
              <AnimatedSection key={index}>
                <Card className="h-full overflow-hidden border border-border/70 bg-card/90 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <CardContent className="p-6">
                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <benefit.icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="layanan" className="py-24 px-4">
        <div className="container max-w-6xl mx-auto">
          <AnimatedSection className="text-center mb-14">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-primary mb-4">
              <span className="text-sm font-semibold">Layanan Kami</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-semibold mb-4 text-balance">Pilih pijatan favorit Anda</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Paket pijat pilihan dengan fokus hasil, kenyamanan, dan pemulihan tubuh yang terasa nyata.
            </p>
          </AnimatedSection>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                name: "Pijat Tradisional",
                features: [
                  "Teknik pijat tradisional Indonesia",
                  "Meredakan pegal seluruh tubuh",
                  "Melancarkan peredaran darah",
                  "Relaksasi mendalam dan nyaman",
                ],
              },
              {
                name: "Pijat Refleksi",
                features: [
                  "Fokus titik refleksi kaki dan tangan",
                  "Stimulasi organ dalam & sistem imun",
                  "Mengurangi stress harian",
                  "Sensasi ringan di seluruh tubuh",
                ],
              },
              {
                name: "Relaksasi Premium",
                features: [
                  "Kombinasi teknik tradisional + relaksasi",
                  "Full body massage dengan aromaterapi",
                  "Tekanan disesuaikan preferensi",
                  "Pengalaman relaksasi maksimal",
                ],
              },
            ].map((service, index) => (
              <AnimatedSection key={index}>
                <Card
                  className="relative h-full overflow-hidden border border-border/70 bg-card/90 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                >
                  <CardContent className="p-8">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-2xl font-semibold mb-1">{service.name}</h3>
                      </div>
                      <div className="rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
                        Nyaman
                      </div>
                    </div>

                    <ul className="mt-6 space-y-3">
                      {service.features.map((feature, fIndex) => (
                        <li key={fIndex} className="flex items-start gap-2 text-sm text-foreground">
                          <svg
                            className="mt-1 h-5 w-5 text-primary flex-shrink-0"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimoni" className="py-24 px-4 bg-secondary/40">
        <div className="container max-w-6xl mx-auto">
          <AnimatedSection className="text-center mb-14">
            <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-primary mb-4">
              <span className="text-sm font-semibold">Testimoni</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-semibold mb-4 text-balance">Kata mereka yang sudah mencoba</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Cerita nyata dari klien yang merasakan manfaat pijat tradisional kami.
            </p>
          </AnimatedSection>

          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                name: "Siti Rahayu",
                role: "Ibu Rumah Tangga",
                content:
                  "Setelah rutin pijat di sini, punggung saya yang sering pegal sudah jauh lebih baik. Terapisnya profesional dan ramah. Highly recommended!",
                rating: 5,
              },
              {
                name: "Budi Santoso",
                role: "Karyawan Swasta",
                content:
                  "Pelayanan sangat memuaskan. Tempatnya bersih, nyaman, dan hasilnya benar-benar terasa. Stress kerja langsung hilang.",
                rating: 5,
              },
              {
                name: "Dewi Lestari",
                role: "Pengusaha",
                content:
                  "Sudah langganan di sini hampir 2 tahun. Pijat tradisionalnya sangat membantu mengurangi kelelahan. Harga terjangkau, hasil maksimal!",
                rating: 5,
              },
            ].map((testimonial, index) => (
              <AnimatedSection key={index}>
                <Card className="relative h-full overflow-hidden border border-border/70 bg-card/90 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
                  <CardContent className="p-8">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                        ★★★★★
                      </div>
                      <span className="text-xs text-muted-foreground">Klien puas</span>
                    </div>
                    <p className="text-muted-foreground leading-relaxed mb-6 italic">{`"${testimonial.content}"`}</p>
                    <div>
                      <p className="font-semibold text-lg">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <AnimatedSection>
        <section className="relative overflow-hidden py-24 px-4">
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#5c3b1e] via-[#3a2a1a] to-[#8b5a2b]" />
          <div className="container max-w-5xl mx-auto text-center text-[#5c3b1e]">
            <h2 className="text-4xl md:text-5xl font-semibold mb-4 text-balance">
              Siap merasakan relaksasi & kesehatan optimal?
            </h2>
            <p className="text-lg md:text-xl mb-10 text-[#5c3b1e] leading-relaxed">
              Booking sekarang dan nikmati pengalaman pijat tradisional premium tanpa ribet.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                className="bg-background text-foreground hover:bg-background/90 text-base md:text-lg px-7 md:px-8 py-5 h-auto"
              >
                <Link
                  href="https://wa.me/6282333583768?text=Halo%20saya%20ingin%20booking%20pijat"
                  className="flex items-center gap-2"
                >
                  Hubungi via WhatsApp
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Location Section */}
      <section id="lokasi" className="py-24 px-4 bg-secondary/30">
        <div className="container max-w-6xl mx-auto">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <AnimatedSection className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-primary">
                <span className="text-sm font-semibold">Lokasi</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-semibold text-balance">Kunjungi Pijat Tradisional EDY</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Temukan lokasi kami dengan mudah melalui Google Maps. Klik peta untuk membuka rute terbaik ke tempat
                pijat.
              </p>
              <div className="grid gap-4">
                <div className="flex items-start gap-3 sm:gap-4 rounded-2xl border border-border/60 bg-card/90 p-4 shadow-sm">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Alamat</p>
                    <p className="text-base font-semibold text-foreground">
                      Jl. Gn. Athena No.11A, Padangsambian Klod, Kec. Denpasar Bar., Kota Denpasar, Bali 80361
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 sm:gap-4 rounded-2xl border border-border/60 bg-card/90 p-4 shadow-sm">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Jam operasional</p>
                    <p className="text-base font-semibold text-foreground">17.30 - 23.00 WIB</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 sm:gap-4 rounded-2xl border border-border/60 bg-card/90 p-4 shadow-sm">
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">WhatsApp</p>
                    <p className="text-base font-semibold text-foreground">082333583768</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection className="animate-zoom-in animation-delay-200">
              <div className="aspect-video overflow-hidden rounded-[24px] border border-border/70 bg-muted shadow-xl">
                <iframe
                  src="https://www.google.com/maps?q=-8.6833403,115.1760307&hl=id&z=17&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Lokasi Pijat Tradisional EDY"
                />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t">
        <div className="container max-w-6xl mx-auto px-4 py-14">
          <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
            <div className="space-y-3">
              <div className="relative h-32 w-32">
                <img src="/logo.png" alt="Pijat Tradisional EDY" className="h-full w-full object-contain" />
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Solusi alami untuk kesehatan dan relaksasi tubuh Anda dengan teknik pijat tradisional terpercaya.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Layanan</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>Pijat Tradisional</li>
                <li>Pijat Refleksi</li>
                <li>Relaksasi Premium</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold mb-1">Kontak</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center gap-2 text-foreground">
                  <Phone className="h-4 w-4" />
                  <span>082333583768</span>
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>17.30 - 23.00 WIB</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-muted-foreground text-sm">© {currentYear} Pijat Tradisional EDY. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <Link
        href="https://wa.me/6282333583768?text=Halo%20saya%20ingin%20booking%20pijat"
        className="fixed bottom-6 right-6 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-xl shadow-green-500/40 transition hover:scale-105 hover:bg-green-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500"
        aria-label="Booking via WhatsApp"
      >
        <svg className="h-7 w-7" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </Link>
    </div>
  )
}

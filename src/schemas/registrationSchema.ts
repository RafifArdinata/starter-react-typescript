import { z } from "zod";

export const registrationSchema = z.object({
  namaLengkap: z
    .string()
    .min(1, "Nama lengkap wajib diisi")
    .min(3, "Nama santri minimal 3 karakter"),

  nis: z
    .number({
      error: "NIS wajib diisi dengan angka",
    })
    .min(100, "NIS minimal angka 100"),

  umur: z
    .number({
      error: "Umur wajib diisi dengan angka",
    })
    .min(15, "Umur minimal 15 tahun")
    .max(20, "Umur maksimal 20 tahun"),

  jenisKelamin: z.enum(["Laki-laki", "Perempuan"], {
    error: "Wajib memilih jenis kelamin",
  }),

  bidangSertifikasi: z
    .string()
    .min(1, "Wajib memilih salah satu bidang sertifikasi"),

  tools: z
    .array(z.string())
    .min(1, "Pilih minimal 1 tools yang dikuasai"),

  persetujuan: z.literal(true, {
    error: "Anda wajib menyetujui tata tertib sebelum mengirim formulir",
  }),
});

export type RegistrationFormData = z.infer<typeof registrationSchema>;
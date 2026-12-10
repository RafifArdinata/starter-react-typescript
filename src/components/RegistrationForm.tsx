import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  registrationSchema,
  RegistrationFormData,
} from "../schemas/registrationSchema";

interface RegistrationFormProps {
  onSuccessSubmit: (data: RegistrationFormData) => void;
}

const TOOLS_OPTIONS = ["VS Code", "Git/GitHub", "Figma", "Postman"];

export const RegistrationForm: React.FC<RegistrationFormProps> = ({
  onSuccessSubmit,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<RegistrationFormData>({
    resolver: zodResolver(registrationSchema),
    mode: "onChange",
    defaultValues: {
      namaLengkap: "",
      bidangSertifikasi: "",
      tools: [],
    },
  });

  const onSubmit = (data: RegistrationFormData) => {
    onSuccessSubmit(data);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="bg-white rounded-md p-7 shadow-[0_2px_12px_rgba(0,0,0,0.08)] border border-gray-100"
    >
      <h2 className="text-center text-lg font-bold text-gray-800 mb-6">
        Pendaftaran Uji Sertifikasi IT Santri
      </h2>

      {/* 1. Nama Lengkap */}
      <div className="mb-4">
        <label
          htmlFor="namaLengkap"
          className="block text-xs font-bold text-gray-800 mb-1.5"
        >
          Nama Lengkap
        </label>
        <input
          id="namaLengkap"
          type="text"
          placeholder="Masukkan nama santri"
          className="w-full px-3 py-2 border border-gray-300 rounded text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900"
          {...register("namaLengkap")}
        />
        {errors.namaLengkap && (
          <p className="text-red-500 text-[11px] mt-1">
            {errors.namaLengkap.message}
          </p>
        )}
      </div>

      {/* 2. NIS */}
      <div className="mb-4">
        <label
          htmlFor="nis"
          className="block text-xs font-bold text-gray-800 mb-1.5"
        >
          NIS
        </label>
        <input
          id="nis"
          type="number"
          placeholder="Contoh: 11024"
          className="w-full px-3 py-2 border border-gray-300 rounded text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900"
          {...register("nis", { valueAsNumber: true })}
        />
        {errors.nis && (
          <p className="text-red-500 text-[11px] mt-1">
            {errors.nis.message}
          </p>
        )}
      </div>

      {/* 3. Umur */}
      <div className="mb-4">
        <label
          htmlFor="umur"
          className="block text-xs font-bold text-gray-800 mb-1.5"
        >
          Umur
        </label>
        <input
          id="umur"
          type="number"
          placeholder="Contoh: 16"
          className="w-full px-3 py-2 border border-gray-300 rounded text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900"
          {...register("umur", { valueAsNumber: true })}
        />
        {errors.umur && (
          <p className="text-red-500 text-[11px] mt-1">
            {errors.umur.message}
          </p>
        )}
      </div>

      {/* 4. Jenis Kelamin */}
      <div className="mb-4">
        <span className="block text-xs font-bold text-gray-800 mb-1.5">
          Jenis Kelamin
        </span>
        <div className="flex items-center gap-5">
          <label className="flex items-center gap-1.5 text-xs text-gray-700 cursor-pointer">
            <input
              type="radio"
              value="Laki-laki"
              className="w-3.5 h-3.5 accent-indigo-600 cursor-pointer"
              {...register("jenisKelamin")}
            />
            <span>Laki-laki</span>
          </label>
          <label className="flex items-center gap-1.5 text-xs text-gray-700 cursor-pointer">
            <input
              type="radio"
              value="Perempuan"
              className="w-3.5 h-3.5 accent-indigo-600 cursor-pointer"
              {...register("jenisKelamin")}
            />
            <span>Perempuan</span>
          </label>
        </div>
        {errors.jenisKelamin && (
          <p className="text-red-500 text-[11px] mt-1">
            {errors.jenisKelamin.message}
          </p>
        )}
      </div>

      {/* 5. Bidang Sertifikasi */}
      <div className="mb-4">
        <label
          htmlFor="bidangSertifikasi"
          className="block text-xs font-bold text-gray-800 mb-1.5"
        >
          Bidang Sertifikasi
        </label>
        <select
          id="bidangSertifikasi"
          className="w-full px-3 py-2 border border-gray-300 rounded text-xs text-gray-800 bg-white focus:outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900"
          {...register("bidangSertifikasi")}
        >
          <option value="">-- Pilih Bidang Ujian --</option>
          <option value="Frontend Web">Frontend Web Engineering</option>
          <option value="Backend API">Backend API Engineering</option>
          <option value="UI/UX Design">UI/UX Product Design</option>
        </select>
        {errors.bidangSertifikasi && (
          <p className="text-red-500 text-[11px] mt-1">
            {errors.bidangSertifikasi.message}
          </p>
        )}
      </div>

      {/* 6. Tools yang Dikuasai */}
      <div className="mb-4">
        <span className="block text-xs font-bold text-gray-800 mb-1.5">
          Tools yang Dikuasai
        </span>
        <div className="grid grid-cols-2 gap-y-2 gap-x-4">
          {TOOLS_OPTIONS.map((tool) => (
            <label
              key={tool}
              className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer"
            >
              <input
                type="checkbox"
                value={tool}
                className="w-3.5 h-3.5 accent-indigo-600 rounded-xs cursor-pointer"
                {...register("tools")}
              />
              <span>{tool}</span>
            </label>
          ))}
        </div>
        {errors.tools && (
          <p className="text-red-500 text-[11px] mt-1">
            {errors.tools.message}
          </p>
        )}
      </div>

      {/* 7. Persetujuan Tata Tertib */}
      <div className="mb-5">
        <label className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer">
          <input
            type="checkbox"
            className="w-3.5 h-3.5 accent-indigo-600 rounded-xs cursor-pointer"
            {...register("persetujuan")}
          />
          <span>Saya menyetujui tata tertib ujian sertifikasi IT</span>
        </label>
        {errors.persetujuan && (
          <p className="text-red-500 text-[11px] mt-1">
            {errors.persetujuan.message}
          </p>
        )}
      </div>

      {/* Tombol Kirim */}
      <button
        type="submit"
        disabled={!isValid}
        className={`w-full py-2.5 text-white font-semibold text-xs rounded transition ${
          isValid
            ? "bg-indigo-600 hover:bg-indigo-700 cursor-pointer"
            : "bg-indigo-300 cursor-not-allowed"
        }`}
      >
        Kirim Pendaftaran Ujian
      </button>
    </form>
  );
};
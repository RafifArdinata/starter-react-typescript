import React from "react";
import { RegistrationFormData } from "../schemas/registrationSchema";

interface SummaryCardProps {
  data: RegistrationFormData;
}

export const SummaryCard: React.FC<SummaryCardProps> = ({ data }) => {
  return (
    <div className="bg-white rounded-md p-6 shadow-[0_2px_12px_rgba(0,0,0,0.08)] border border-gray-100 border-t-4 border-t-indigo-500">
      <h3 className="text-sm font-bold text-gray-800 pb-3 mb-3 border-b border-gray-200">
        Ringkasan Data Pendaftaran Santri
      </h3>

      <div className="space-y-2 text-xs">
        <div className="flex justify-between">
          <span className="text-gray-500">Nama Lengkap:</span>
          <span className="font-semibold text-gray-800">
            {data.namaLengkap}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">NIS:</span>
          <span className="font-semibold text-gray-800">{data.nis}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Umur:</span>
          <span className="font-semibold text-gray-800">{data.umur} tahun</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Jenis Kelamin:</span>
          <span className="font-semibold text-gray-800">
            {data.jenisKelamin}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Bidang Sertifikasi:</span>
          <span className="font-semibold text-gray-800">
            {data.bidangSertifikasi}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Tools Dikuasai:</span>
          <span className="font-semibold text-gray-800">
            {data.tools.join(", ")}
          </span>
        </div>
      </div>
    </div>
  );
};
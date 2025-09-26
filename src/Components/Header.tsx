import React from 'react';
import { Button } from './UI/Button';
import { User, LogOut } from 'lucide-react';
import logo from "../assets/Images/logo-HA.png"

export function HospitalHeader() {
  return (
    <div className="bg-gradient-to-r from-blue-700 to-blue-600 text-white">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <img src={logo} alt='Hospital Angeles' />
            </div>
          </div>

          {/* Navegación central */}
          <div className="hidden md:flex items-center gap-8">
            <Button variant="ghost" className="text-white hover:text-white hover:bg-white/10">
              Pacientes
            </Button>
            <Button variant="ghost" className="text-white hover:text-white hover:bg-white/10">
              Soporte
            </Button>
          </div>

          {/* Usuario + Botón Salir */}
          <div className="flex items-center gap-4">
            {/* Botón salir estilo sólido */}
            <Button className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded">
              <LogOut className="w-4 h-4" />
              Salir
            </Button>

            {/* Tarjeta usuario */}
            <div className="flex items-center gap-2 bg-white/10 px-3 py-2 rounded-lg">
              <div className="bg-white text-blue-700 rounded-full p-1">
                <User className="w-6 h-6" />
              </div>
              <div className="leading-tight">
                <p className="font-semibold text-sm">Norma Rodriguez</p>
                <p className="text-xs text-blue-100">Paciente</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

          
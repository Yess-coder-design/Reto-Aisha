import React from 'react';
import { Button } from './UI/Button';
import { Badge } from './UI/Badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './UI/Table';
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger
} from './UI/Alert-dialog';
import { Trash2, Eye, List, AlertTriangle, LifeBuoy } from 'lucide-react';
import { toast } from 'sonner';

export function MyReports() {
  // Datos igual que en la imagen
  const tickets = [
    { id: '001', subject: 'Error en sistema de laboratorio',          priority: 'Alta',    date: '23-01-2024', status: 'Abierto' },
    { id: '002', subject: 'Problema con impresora de reportes',       priority: 'Media',   date: '23-01-2024', status: 'En Progreso' },
    { id: '003', subject: 'Solicitud de acceso a módulo de farmacia', priority: 'Baja',    date: '22-01-2024', status: 'Resuelto' },
    { id: '004', subject: 'Error en sistema de citas',                priority: 'Urgente', date: '23-01-2024', status: 'Abierto' },
    { id: '005', subject: 'Lentitud en sistema de expedientes',       priority: 'Media',   date: '22-01-2024', status: 'En Progreso' },
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case 'urgente': return 'bg-red-100 text-red-800';
      case 'alta':    return 'bg-orange-100 text-orange-800';
      case 'media':   return 'bg-yellow-100 text-yellow-800';
      case 'baja':    return 'bg-green-100 text-green-800';
      default:        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'abierto':      return 'bg-blue-100 text-blue-800';
      case 'en progreso':  return 'bg-yellow-100 text-yellow-800';
      case 'resuelto':     return 'bg-green-100 text-green-800';
      default:             return 'bg-gray-100 text-gray-800';
    }
  };

  const handleDeleteTicket = (ticketId: string) => {
    toast.success(`Ticket #${ticketId} eliminado correctamente`);
  };

  return (
    <div className="p-6 bg-blue-600 min-h-screen">
      {/* Cabecera de página: Soporte Técnico / Lista de Tickets */}
      <div className="max-w-6xl mx-auto text-white mb-4">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-md bg-white/10 flex items-center justify-center">
            <LifeBuoy className="w-5 h-5" />
          </div>
          <h2 className="text-lg font-semibold">Soporte Técnico</h2>
        </div>
        <p className="mt-2 text-white/80">Lista de Tickets</p>
      </div>

      {/* Card con botones de pastilla y tabla */}
      <div className="max-w-6xl mx-auto bg-white rounded-lg shadow-md p-6">
        {/* Botones superiores */}
        <div className="mb-6 flex items-center gap-3">
          <Button
            className="h-9 rounded-full border border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100
                       inline-flex items-center gap-2 px-4"
          >
            <List className="w-4 h-4" />
            Mis Reportes ({tickets.length})
          </Button>

          <Button
            className="h-9 rounded-full border border-gray-200 bg-white text-gray-700 hover:bg-gray-50
                       inline-flex items-center gap-2 px-4"
            onClick={() => toast.info('Abrir formulario para reportar un problema')}
          >
            <AlertTriangle className="w-4 h-4" />
            Reportar Problema
          </Button>
        </div>

        {/* Encabezado de sección de la tabla */}
        <h3 className="text-xl font-semibold mb-1">Mis Reportes (5 tickets)</h3>
        <p className="text-gray-600 mb-4">Gestiona y consulta el estado de tus tickets de soporte</p>

        {/* Tabla */}
        <div className="overflow-x-auto">
          <Table className="w-full border-collapse">
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead>Asunto</TableHead>
                <TableHead>Prioridad</TableHead>
                <TableHead>Fecha</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead>ID Ticket</TableHead>
                <TableHead>Acciones</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {tickets.map((ticket, index) => (
                <TableRow key={ticket.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <TableCell>{ticket.subject}</TableCell>
                  <TableCell>
                    <Badge className={`px-2 py-1 rounded ${getPriorityColor(ticket.priority)}`}>
                      {ticket.priority}
                    </Badge>
                  </TableCell>
                  <TableCell>{ticket.date}</TableCell>
                  <TableCell>
                    <Badge className={`px-2 py-1 rounded ${getStatusColor(ticket.status)}`}>
                      {ticket.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-mono">#{ticket.id}</TableCell>
                  <TableCell className="flex gap-2">
                    <Button className="bg-blue-600 hover:bg-blue-700 p-2 rounded">
                      <Eye className="w-4 h-4 text-white" />
                    </Button>

                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button className="bg-red-600 hover:bg-red-700 p-2 rounded">
                          <Trash2 className="w-4 h-4 text-white" />
                        </Button>
                      </AlertDialogTrigger>

                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>¿Estás seguro?</AlertDialogTitle>
                          <AlertDialogDescription>
                            Esta acción no se puede deshacer.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancelar</AlertDialogCancel>
                          <AlertDialogAction
                            onClick={() => handleDeleteTicket(ticket.id)}
                            className="bg-red-600 hover:bg-red-700"
                          >
                            Eliminar
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}

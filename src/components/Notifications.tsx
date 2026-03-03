// Definición de la Interface según instrucciones
interface NotificacionProps {
  mensaje: string;
  tipo: 'exito' | 'alerta' | 'error';
}

const Notificacion = ({ mensaje, tipo }: NotificacionProps) => {
  // Lógica de diseño (Tailwind)
  const estilos = {
    exito: "bg-green-100 text-green-800 border-green-500",
    alerta: "bg-yellow-100 text-yellow-800 border-yellow-500",
    error: "bg-red-100 text-red-800 border-red-500",
  };

  return (
    <div className={`p-4 border-l-4 rounded mb-4 ${estilos[tipo]}`}>
      {mensaje}
    </div>
  );
};

export default Notificacion;
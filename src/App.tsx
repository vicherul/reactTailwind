import Notificacion from './components/Notifications';

function App() {
  return (
   
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
      
      {/* Este div opcional controla que las notificaciones no sean demasiado anchas */}
      <div className="w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center">Sistema de Notificaciones</h1>
        
        <Notificacion 
          mensaje="La operación se realizó con éxito." 
          tipo="exito" 
        />

        <Notificacion 
          mensaje="Atención: Revisa los datos ingresados." 
          tipo="alerta" 
        />

        <Notificacion 
          mensaje="Ha ocurrido un error al procesar la solicitud." 
          tipo="error" 
        />
      </div>

    </div>
  );
}

export default App;

// Steps for those whose work has stopped, by kind of place (Spanish).
const REDE = { acao: 'Saca de la red los equipos afectados. No borres nada.', porque: 'Eso frena el ataque y guarda las pruebas para quien vaya a investigar.' };
const BANCO = { acao: 'Llama al banco, al número que está en la tarjeta, y cuenta qué pasó.', porque: 'Pide que vigilen los pagos nuevos y que bloqueen los accesos que no reconoces.' };
const CONTAS = { acao: 'Frena cualquier cambio en las cuentas a las que ustedes pagan.', porque: 'En la confusión, un mensaje falso de “cambiamos de banco” pasa fácil. Confirma por voz, en un número que ya tenías.' };
const RESGATE = { acao: 'No pagues el rescate. Consulta antes No More Ransom.', porque: 'Pagar no garantiza que recuperes nada. El sitio reúne llaves para algunos ataques.', contato: 'resgate' };
const AVISO = { acao: 'Avisa al equipo y a los clientes por un canal que el ataque no haya afectado.', porque: 'Quien sabe lo que pasó no paga cobros falsos y te espera.', vai: 'avisos' };
const HOJE = [
  { acao: 'Publica la página de emergencia.', porque: 'Una página simple dice que ustedes siguen ahí y cómo contactarlos.', vai: 'pagina' },
  { acao: 'Crea un canal provisorio, en un dispositivo limpio y con contraseñas nuevas.', porque: 'El canal de antes puede estar en manos de quien atacó.' },
  { acao: 'Si tienen seguro, avisa a la aseguradora antes de tocar las máquinas.', porque: 'El contrato puede exigirlo.' },
  { acao: 'Haz también la denuncia ante la policía y guarda el número.', porque: 'El banco, el seguro y las plataformas suelen pedirlo.' },
  { acao: 'Si se pueden haber filtrado datos de personas, revisa hoy el plazo para avisar.', porque: 'La ley suele dar pocos días. Habla con quien se ocupa de esto en la empresa.', contato: 'dados' }];
const TRES = [
  { acao: 'Vuelve a recibir pedidos en una planilla nueva, en un dispositivo limpio.', porque: 'Escribe solo lo necesario. No copies archivos de la máquina afectada.' },
  { acao: 'Llama a un técnico de confianza para encontrar por dónde entraron.', porque: 'Volver a encender todo antes de eso puede traer el ataque de vuelta.' },
  { acao: 'Prueba la copia de seguridad en un dispositivo aparte.', porque: 'Una copia que nunca se probó puede no abrir.' },
  { acao: 'Avisa del ataque a quien se ocupa de esto en tu país.', porque: 'Ellos juntan los casos y pueden orientar. Separa los registros, con fecha y hora.', contato: 'incidente' }];
const t = (nome, hora, hoje = [], tres = []) => ({ nome, hora: [...hora, REDE, AVISO, BANCO, CONTAS, RESGATE], hoje: [...hoje, ...HOJE], tres: [...tres, ...TRES] });
export const TIPOS = {
  saude: t('Hospital, clínica o consultorio', [
    { acao: 'Primero, los pacientes. Activa el plan de contingencia y pasa todo a papel.', porque: 'El cuidado no espera al sistema: nombre, alergias, medicamentos y horarios a mano, revisados por dos personas.' },
    { acao: 'Avisa al servicio de emergencias que les manda pacientes y a los centros de salud cercanos.', porque: 'Necesitan saber qué pueden recibir ustedes ahora y qué no.' }],
    [{ acao: 'Llama a quienes tienen un procedimiento hoy o mañana.', porque: 'Usa la agenda en papel y la memoria del equipo para rehacer la lista.' }]),
  escola: t('Escuela, guardería o centro de cursos', [
    { acao: 'Controla en papel la entrada y la salida: quién puede recoger a cada estudiante.', porque: 'La seguridad de los niños y las niñas va antes que las notas y que el sistema.' }],
    [{ acao: 'Avisa a las familias con una nota en papel y por el canal que ya conocen.', porque: 'Un número nuevo, por sí solo, parece una estafa.' }], [{ acao: 'Rehaz en papel la lista de asistencia y los contactos, grupo por grupo.', porque: 'Es la base para que todo vuelva, sin depender de la máquina afectada.' }]),
  comercio: t('Tienda, restaurante o entregas', [
    { acao: 'Sigue vendiendo en papel: pedido, monto, nombre y teléfono.', porque: 'Una hoja por pedido mantiene la puerta abierta hoy.' },
    { acao: 'Cobra solo con la terminal de tarjetas o con la aplicación oficial del banco.', porque: 'Y en un dispositivo que el ataque no haya afectado.' }], [], [{ acao: 'Cuenta las existencias de lo que más se vende.', porque: 'Diez productos bien contados bastan para vender con seguridad.' }]),
  servico: t('Oficina, taller, salón o servicio', [
    { acao: 'Rehaz en papel la agenda de hoy y de mañana.', porque: 'El celular, los recibos y la memoria del equipo ayudan.' }], [{ acao: 'Revisa con tu contador o contadora los pagos de esta semana.', porque: 'Los sueldos y los impuestos tienen fecha. Esa persona tiene copia de parte de los datos.' }]),
  publico: t('Asociación, ONG o servicio público', [
    { acao: 'Sigue atendiendo en persona, con un formulario en papel.', porque: 'Quien depende de ustedes no puede quedarse sin una puerta.' },
    { acao: 'Haz una lista de quienes corren riesgo si se quedan sin atención, y llámalos primero.', porque: 'No todo el mundo puede esperar a que vuelva el sistema.' }])
};
export const ETAPAS = { hora: 'Primera hora', hoje: 'Hoy mismo', tres: 'Hasta el tercer día' };
export const MOCHILA = [
  ['papel', 'Lista de contactos en papel', 'Banco, contador, seguro, técnico, proveedores y diez clientes. Más abajo hay una hoja lista para imprimir.'],
  ['copia', 'Una copia de los datos fuera de la red', 'Un disco que queda desconectado. Cada tres meses, prueben que abre.'],
  ['etapas', 'Verificación en dos pasos en las cuentas principales', 'Correo, banco, mensajes y redes. Guarden en papel los códigos de recuperación.'],
  ['dominio', 'La dirección del sitio a nombre de la empresa', 'Con acceso de ustedes, no solo de quien hizo el sitio.'],
  ['pagina', 'La página de emergencia lista', 'Háganla ahora, con calma, y guarden el archivo fuera de la red.'],
  ['avisos', 'Los avisos ya escritos', 'Para clientes, proveedores y equipo.'],
  ['pessoas', 'Quién decide y quién reemplaza', 'Dos nombres para hablar con el banco y dos para hablar con el público.'],
  ['ensaio', 'Un simulacro de 30 minutos', '“Mañana nada enciende.” Cada persona dice qué haría. Anoten lo que faltó.']
];

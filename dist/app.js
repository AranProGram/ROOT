const $=id=>document.getElementById(id), modal=$('modal'), q=$('query'), key='root.lab.v3';
const icons={
root:'M3 3h18v18H3z M6 8l4 4-4 4m6 0h6',
home:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
ctf:'M5 22V3q4-3 8 0t8 0v11q-4 3-8 0t-8 0',
note:'M5 2h10l5 5v15H5z M14 2v6h6M9 12h7m-7 5h5',
cmd:'M3 5l7 7-7 7m10 0h8',word:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
event:'M3 5h18v16H3zM7 2v6m10-6v6M3 11h18',search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
export:'M12 3v12m-5-5 5 5 5-5M3 15v6h18v-6',plus:'M4 12h16M12 4v16',close:'M5 5l14 14M19 5 5 19',
edit:'M3 21l5-1L21 7l-4-4L4 16zM14 6l4 4',copy:'M9 9h12v12H9zM5 15H3V3h12v2',
cup:'M7 3h10v6a5 5 0 0 1-10 0zM7 5H2q0 7 6 7m9-7h5q0 7-6 7M12 14v6m-5 1h10',
chev:'M9 6l6 6-6 6',people:'M15 8a3 3 0 1 1-6 0 3 3 0 1 1 6 0M5 21a7 7 0 0 1 14 0'
};
const ic=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>';
const colors={ctf:'#57f6bd',note:'#ba9bff',cmd:'#68baff',word:'#ffa485',event:'#f399db'};
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const base=[
['ctf','Basic Pentesting','TryHackMe','Identificación de servicios, permisos y autenticación.','basicpentestingjt'],
['ctf','CyberHeroes','TryHackMe','Seguridad de aplicaciones web.','cyberheroes'],
['note','Fundamentos de Linux','Linux','Los permisos se agrupan en propietario, grupo y otros. La letra r indica lectura, w escritura y x ejecución. En directorios, x permite atravesarlos.'],
['note','Puertos y servicios','Redes','Una misma dirección IP puede ofrecer distintas aplicaciones. HTTP usa por defecto el puerto 80 y HTTPS el 443. El número de puerto por sí solo no confirma la aplicación.'],
['note','Autenticación y autorización','Seguridad web','La autenticación verifica quién eres. La autorización determina qué acciones puedes realizar sobre un recurso.'],
['cmd','Directorio actual','Linux','pwd'],['cmd','Archivos y permisos','Linux','ls -la'],['cmd','Uso del disco','Linux','df -h'],['cmd','Interfaces de red','Redes','ip -br addr'],
['word','SMB','Redes','Server Message Block. Protocolo para compartir archivos e impresoras en una red.'],['word','Bastionado','Seguridad','Proceso de reducir la exposición de un sistema mediante parches, permisos mínimos y desactivación de servicios innecesarios.']
].map(([type,title,cat,body,slug],i)=>({id:String(i),type,title,cat,body,...(slug?{a:true,b:true,level:'Fácil',url:'https://tryhackme.com/room/'+slug}:{})}));
Object.assign(icons,{
 settings:'M10 2h4l.6 2.7 2 .9 2.5-1.3 2 3.5-2 2 .2 2.2 2.3 1.8-1.8 3.6-2.7-.7-2 1.4-.5 3.5H10L9 18.5l-2-1.4-2.6.7-2-3.6L5 12l.1-2-2-2.2 2-3.5 2.5 1.3 2-.9zM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
 chat:'M20 14a4 4 0 0 1-4 4h-5l-6 4v-5q-2-1-2-4V7a4 4 0 0 1 4-4h10q4 0 4 4zM8 9h8m-8 4h5',
 moon:'M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4'
});
const people=['a','b'],avatars=['🦊','🐈‍⬛','🐼','🐺','🐯','🐸','🦉','🐙','🐧','🦝','🐲','🐰','💀','👾','👽','🤖','🥷','👻','🦖','🦇','🍄','🌙','⚡','🛸'];
const initial={a:{name:'Arán',emoji:avatars[0]},b:{name:'Bea',emoji:avatars[1]}};
const prefKey=id=>'root.pref.v2.'+id;
function read(id,fallback){
 try{return JSON.parse(localStorage.getItem(id))??fallback}catch{return fallback}
}
function persist(id,value){
 try{localStorage.setItem(id,JSON.stringify(value));return true}
 catch{alert(t('No se pudo guardar en este navegador.','Could not save in this browser.'));return false}
}
const prefs=id=>({...initial[id],...read(prefKey(id),{})});
// Contenido compartido. Los cambios personales permanecen en el navegador.
const library=[
  {
    "id": "10",
    "type": "word",
    "title": "Bastionado",
    "cat": "Glosario",
    "body": "Bastionar un sistema consiste en reducir sus puntos débiles. Por ejemplo, se aplican parches, se desactivan servicios innecesarios y se limitan los permisos. Un servidor bastión es un equipo que controla el acceso a otros sistemas."
  },
  {
    "id": "notion-g1",
    "type": "word",
    "title": "CIFRAR",
    "cat": "Glosario",
    "body": "Cifrar se refiere al proceso de convertir datos o información en un formato que solo puede ser leído o interpretado por personas o sistemas autorizados. Es decir, cuando un disco está cifrado, el contenido se vuelve inaccesible sin la clave correcta."
  },
  {
    "id": "notion-g2",
    "type": "word",
    "title": "EDR",
    "cat": "Glosario",
    "body": "En el contexto de la ciberseguridad, EDR significa Endpoint Detection and Response (Detección y Respuesta en el Endpoint). Es una solución de seguridad que monitorea continuamente los dispositivos finales (endpoints) de una red, como computadoras, servidores y dispositivos móviles, para detectar y responder a amenazas cibernéticas. EDR es una tecnología crucial para proteger los dispositivos en una red y para la detección proactiva y respuesta a amenazas cibernéticas avanzadas."
  },
  {
    "id": "notion-g3",
    "type": "word",
    "title": "EXPLOIT",
    "cat": "Glosario",
    "body": "Código o técnica que aprovecha una vulnerabilidad. La vulnerabilidad es el fallo y el exploit es la forma de aprovecharlo."
  },
  {
    "id": "notion-g4",
    "type": "word",
    "title": "FuzzingWeb",
    "cat": "Glosario",
    "body": "Es una técnica de ciberseguridad que consiste en enviar múltiples datos aleatorios o semi-aleatorios a aplicaciones web para descubrir vulnerabilidades. Esta técnica automatizada prueba entradas inesperadas en formularios, parámetros URL y APIs para identificar errores que podrían ser explotados por atacantes."
  },
  {
    "id": "notion-g5",
    "type": "word",
    "title": "PARTICIÓN",
    "cat": "Glosario",
    "body": "Una partición de un disco duro es una división lógica del espacio de almacenamiento en un disco físico. Imagina un disco duro como un gran contenedor de datos; al crear particiones, estás dividiendo ese contenedor en compartimentos más pequeños, cada uno con su propio sistema de archivos y estructura de datos. Ejemplo: sda1 y sdb1 son particiones de sda y sdb."
  },
  {
    "id": "notion-g7",
    "type": "word",
    "title": "PAYLOAD",
    "cat": "Glosario",
    "body": "Es la carga útil. En una comunicación son los datos que transporta un mensaje. En el contexto de un exploit es el código o los datos que realizan la acción prevista."
  },
  {
    "id": "notion-g8",
    "type": "word",
    "title": "PKEXEC",
    "cat": "Glosario",
    "body": "Es una herramienta en Linux que permite a los usuarios ejecutar programas con privilegios elevados (como si fueran el usuario root) de manera segura. Es parte del paquete PolicyKit (polkit), que gestiona permisos para ejecutar tareas administrativas en el sistema."
  },
  {
    "id": "notion-g9",
    "type": "word",
    "title": "REVERSE SHELL",
    "cat": "Glosario",
    "body": "Una Reverse Shell es una técnica donde una máquina objetivo establece una conexión hacia el atacante, permitiéndole tomar control remoto del sistema. A diferencia de una conexión normal donde el atacante se conecta al objetivo, en este caso la víctima inicia la conexión hacia el atacante."
  },
  {
    "id": "notion-g10",
    "type": "word",
    "title": "SISTEMA DE FICHEROS",
    "cat": "Glosario",
    "body": "El sistema de ficheros, también conocido como sistema de archivos, es la forma en que un sistema operativo organiza y gestiona los datos en un disco duro o en otro dispositivo de almacenamiento. Existen varios tipos de sistemas de ficheros, y cada uno tiene características y ventajas específicas. Algunos ejemplos incluyen: FAT32: Un sistema de archivos más antiguo y simple, compatible con una amplia gama de dispositivos y sistemas operativos, pero con limitaciones en cuanto a tamaño de archivos y volumen. NTFS: Utilizado principalmente en sistemas Windows, soporta archivos grandes, ofrece mejor seguridad y tiene características avanzadas como la compresión y el cifrado. ext4: Común en sistemas Linux, ofrece buen rendimiento, fiabilidad y características avanzadas como el soporte para grandes volúmenes y archivos."
  },
  {
    "id": "notion-g11",
    "type": "word",
    "title": "TERMINAL",
    "cat": "Glosario",
    "body": "Una terminal, en cambio, es un programa que emula esa consola dentro de un entorno gráfico, como GNOME Terminal o Konsole."
  },
  {
    "id": "notion-g12",
    "type": "word",
    "title": "TTY",
    "cat": "Glosario",
    "body": "Una TTY en Linux es una interfaz que te permite interactuar con el sistema operativo a través de texto. Es decir, la TTY es la consola básica y directa de Linux, accesible sin entorno gráfico."
  },
  {
    "id": "notion-g13",
    "type": "word",
    "title": "VULNERABILITY",
    "cat": "Glosario",
    "body": "Un problema o debilidad que afecta a una maquina. Aprovecharse de una vulnerabilidad permite al atacante conseguir información confidencial o usar códigos maliciosos en el pc de la victima."
  },
  {
    "id": "notion-1",
    "type": "note",
    "title": "Comandos Linux",
    "cat": "Linux",
    "body": "Navegación y directorios\n1. pwd : Muestra la ruta del directorio actual.\n2. ls -l : Lista detallada (permisos, dueño, tamaño, fecha)\n   1. ls : Lista los archivos y carpetas visibles del directorio actual.\n   2. ls -a : Incluye archivos ocultos.\n   3. ls -la : Muestra el listado detallado con permisos, incluidos los archivos ocultos.\n3. cd nombre_carpeta : Cambia de directorio.\n   1. cd .. : Sube al directorio padre. Si estás en /home/kali, pasas a /home.\n   2. cd / : Va al directorio raíz.\n   3. cd ~ : Va al directorio personal del usuario.\nUtilidades de la terminal\n1. ctrl+C : Envía una señal de interrupción (SIGINT) al grupo de procesos en primer plano. El programa puede manejarla y seguir ejecutándose.\n2. clear: Limpia la pantalla de la terminal.\n3. script /dev/null -c bash: Interfaz bash.\nsudo apt install fastfetch: Instalar FastFetch\nnano ~/.zshrc y al final de todo pegar:\nif command -v fastfetch >/dev/null 2>&1; then\nfastfetch\nfi\nArchivos y carpetas\n1. touch nombre_archivo.txt : Crea un archivo vacío si no existe. Si ya existe, actualiza sus fechas de acceso y modificación sin borrar el contenido.\n2. cat nombre_archivo.txt : Muestra el contenido de un archivo.\n3. head nombre_archivo.txt : Muestra las 10 primeras líneas del archivo.\n4. tail nombre_archivo.txt : Muestra las 10 últimas líneas del archivo.\n5. nano nombre_archivo.txt : Editar archivo de texto.\n6. cp nombre_archivo ruta_destino : Copia un archivo. Para copiar una carpeta con su contenido se usa cp -r.\n7. rm nombre_archivo : Elimina archivo.\n8. mkdir nombre_carpeta : Crea una carpeta.\n9. rmdir nombre_carpeta : Borra una carpeta vacía.\n10. rm -r nombre_carpeta : Borra una carpeta con todo su contenido.\n11. mv nombre_archivo nombre_nuevo: Mover un archivo o un directorio a una nueva ubicación.\n12. less nombre_archivo.txt :  Devuelve el contenido de un archivo página a página.\n    1. Barra espaciadora : Avanzar pág.\n    2. b : Retroceder pág.\n    3. Down arrow : Avanzar una línea.\n    4. Up arrow : Retroceder una línea.\n    5. q : Salir y volver a la ventana de terminal anterior.\nAutomatización y tareas programadas\n1. crontab -e : Abre la configuración de tareas programadas donde si se pueden crear comandos automatizados.\nInformación del sistema\n1. whoami : Muestra tu usuario actual.\n2. uname -a : Información del sistema y kernel.\n3. df -h : Espacio disponible en disco.\n4. free -h : Uso de la memoria RAM.\n5. top : Procesos en ejecución en tiempo real.\n6. ps aux : Lista de procesos activos.\nPermisos y usuarios\n1. chmod +x nombre_archivo : Cambia permisos.\n   1. +r: lectura (read)\n   2. +w: escritura (write)\n   3. +x: ejecución (execute)\n   Como dar o quitar permisos:\n   - Dar permisos: chmod u+rwx,g+rwx,o+rwx nombre_archivo.txt\n   - Quitar permisos: chmod u-rwx,g-rwx,o-rwx nombre_archivo.txt\n   - Si el archivo es oculto se pone un punto(.) antes del nombre ej: .nombre_archivo.txt\n2. chown  : Cambia la propiedad de un archivo o directorio. También se puede usar para cambiar la propiedad del usuario o grupo.\n   Chown\n   - Cambiar el usuario propietario de un archivo : sudo chown fgarcia nombre_archivo.txt\n   - Para cambiar el propietario de grupo a security : sudo chown :security nombre_archivo.txt (Se deben poner : antes de security para designarlo como nombre de grupo.\n3. sudo nombre_comando : Ejecuta como administrador.\n4. sudo su : Acceder a usuario administrador.\n5. useradd nombre : Añade usuario.\n   Useradd:\n   - -g : Establece el grupo por defecto del usuario, también llamado su grupo primario. Ejem: sudo useradd -g security fgarcia\n   - -G : Añade al usuario a grupos adicionales, también llamados grupos suplementarios o secundarios. Ejem:  sudo useradd -G finance,admin fgarcia\n6. userdel : Borra un usuario. No borra los archivos del directorio personal del usuario a menos que se utilice la opción -r\n7. passwd nombre_usuario : Cambia la contraseña de un usuario.\n8. usermod : Modifica las cuentas de usuario existentes. Los comandos -g y -G se pueden usar también si ya hay un usuario existente.\n   Usermod:\n   - Cambiar el grupo primario de un user existente: sudo usermod -g executive fgarcia.\n   - Añadir un suplementario a un user existente : sudo usermod -a -G marketing fgarcia.\n     - Si sólo se usa -G, lo que haya después de usermod sustituirá cualquier grupo suplementario existente.\n     - Si se usa -a -G garantiza que se añada los nuevos grupos y que no se sustituya.\n   - Otras opciones para usermod:\n     - -d : Cambia el directorio personal del usuario.\n     - -l : Cambia el nombre del usuario.\n     - -L : Bloquea la cuenta para que el usuario no pueda registrarse.\nRedes y conexión\n1. ping -c 2 google.com : Verifica conexión a internet.\n2. ifconfig o ip a : Muestra configuración de red.\n3. curl url : Descarga contenido desde una URL.\n4. wget url : Descargar archivos desde la web.\n5. nslookup \"pagina\" : Para ver la IP de una página web.\n6. sudo route -n : Muestra la tabla de rutas con direcciones numéricas.\n7. macchanger : Para cambiar la dirección MAC de tu dispositivo.\n8. netdiscover : Herramienta de inventario de dispositivos en una red local.\nBúsqueda\n1. find : Busca directorios y archivos que cumplan los criterios especificados.\n   comandos\n   -name o -iname : La diferencia entre las dos es que -name distingue entre mayúsculas y minúsculas e -iname no.\n   -mtime : Se usa para buscar archivos o directorios modificados por última vez en un perdiodo determinado de tiempo.\n2. grep \"texto\" nombre_archivo.txt : Busca dentro de un archivo.\n   PIPE |\n   - (pipe) | : Ayuda a encontrar directorios y archivos que contengan una palabra específica en sus nombres. Ejemplo: ls /home/analyst/reports | grep users, duevuelve los nombres de archivos y directorios del directorio REPORTS que contienen “users”.\n3. history : Lista los últimos comandos usados.\nGestión de paquetes / Software\nDPKG (Gestor base de Debian)\n1. dpkg -i nombre_paquete.deb: Instala un paquete .deb.\n2. dpkg -r nombre_paquete: Elimina un paquete (sin borrar configuraciones).\n3. dpkg -P nombre_paquete: Elimina completamente (incluye configuraciones).\n4. dpkg -l: Lista los paquetes instalados.\n5. dpkg -s nombre_paquete: Muestra información de un paquete.\napt / apt-get\n1. sudo apt update && sudo apt upgrade -y: Busca actualizaciones y las instala.\n2. sudo apt install nombre_paquete: Instala un paquete de repositorios.\n3. sudo apt remove nombre_paquete: Elimina un paquete.\n4. sudo apt purge nombre_paquete: Elimina paquete + archivos de configuración.\n5. sudo apt autoremove: Limpia paquetes no usados automáticamente.\n6. sudo apt autoremove —dry-run: Simulación de los paquetes que se van a borrar.\n7. apt search nombre: Busca paquetes en repositorios.\n8. apt show nombre_paquete: Muestra detalles del paquete.\nMantenimiento\n1. sudo apt-get install -f: Corrige dependencias rotas.\n2. sudo dpkg —configure -a: Reconfigura paquetes que quedaron a medias.\n3. sudo apt clean: Limpia caché de paquetes descargados.\n4. sudo apt autoclean: Limpia solo caché obsoleto.\n5. sudo dpkg-reconfigure locales: Cambiar idioma de Linux.\nSoporte integrado de Linux\n1. man : Muestra información sobre otros comandos y su funcionamiento.\n2. apropos : Busca en las descripciones de las páginas de manual una cadena específica.\n   1. apropos palabra_buscar : Busca la palabra especificada en las páginas de manual.\n   2. apropos -a palaba_buscar palabra_buscar : Se usa -a para obtener las páginas de manual que contengan esas palabras en sus descripciones.\n3. whatis : Muestra la descripción de un comando en un asola línea.\n[Comandos Linux](https://ciberninjas.com/chuleta-comandos-linux/)"
  },
  {
    "id": "notion-2",
    "type": "note",
    "title": "Comandos FTP y SSH",
    "cat": "Redes",
    "body": "Conexión y sesión FTP y SSH\n1. ftp \"servidor.com\" : Conecta al servidor FTP usando dominio.\n2. ftp \"ip\" : Conecta al servidor usando IP.\n3. open \"servidor.com\" o open \"ip\" : Abrir conexión a un servidor desde dentro del cliente FTP.\n4. user usuario : Indica el usuario y espera a que el cliente FTP solicite la contraseña.\n   - El acceso anónimo solo está disponible si el servidor lo permite y puede pedir una contraseña. El FTP clásico transmite las credenciales sin cifrar.\n5. bye o quit : Salir de FTP.\n6. ssh usuario@ip : Conexión por SSH\n7. exit : Salir de SSH\nNavegación FTP y SSH\n1. pwd : Muestra en qué carpeta del servidor estás.\n2. ls : Lista los archivos y carpetas del servidor (simple).\n3. nlist\n4. dir : Lista de archivos y carpetas con más detalle (similar a ls -l en linux).\n5. cd nombre_carpeta : Cambiar carpeta en el servidor.\n6. lcd nombre_carpeta : Cambia la carpeta local del cliente FTP. Si lo abrís en Kali, esa carpeta está en la máquina virtual.\nTransferencia de archivos por FTP y SSH y descargas web\n1. get nombre_archivo.txt : Descargar un archivo del servidor al pc.\n2. mget nombre_archivo .txt : Descargar varios archivos (ej: todos los txt).\n3. put nombre_archivo.txt : Subir un archivo desde tu pc al servidor.\n4. mput nombre_archivo.jpg : Subir varios archivos (ej: todos los .jpg).\n5. append nombre_archivo.txt : Subir y añadir el contenido al final de un archivo ya existente en el servidor.\n6. scp archivo.txt usuario@ip:/ruta/destino : Subir un archivo por SSH de tu pc a servidor.\n7. scp usuario@ip:/ruta/archivo.txt .: Descarga el archivo por SSH. El punto final indica el directorio actual del equipo donde ejecutáis scp.\n8. scp -r carpeta usuario@ip:/ruta : Copiar carpetas enteras(SSH).\n9. wget : Descargar archivos de internet. Ej: wget http://fileurl/nombre_archivo.txt\nManejo de archivos y directorios en servidor\n1. mkdir nombre_carpeta : Crear carpeta en el servidor.\n2. rmdir nombre_carpeta : Eliminar carpeta del servidor.\n3. delete nombre_archivo.txt : Eliminar archivo del servidor.\nConfiguración de transferencia\n1. binary : Cambiar a modo binario (para imágenes, vídeos, ejecutables).\n2. ascii : Cambiar a modo texto (para archivos .txt, .html, .csv).\n3. status : Ver estado de la conexión y modo actual.\nOtros útiles\nhelp : Lista de comandos disponibles en FTP.\n!nombre_comando : ejecuta un comando de la terminal local sin salir del FTP (ej: !pwd)\nwho : Ver quien está conectado al servidor SSH.\nw : Igual que who pero con más información(SSH)."
  },
  {
    "id": "notion-3",
    "type": "note",
    "title": "Parrot OS",
    "cat": "Linux",
    "body": "Sistema (básico)\n- sudo <comando>: ejecutar como admin\n- adduser <usuario> / deluser <usuario>: gestionar usuarios\n- usermod -aG sudo <usuario>: dar permisos sudo\n- id / groups: ver grupos\n- hostnamectl: ver/cambiar nombre del equipo\n- timedatectl: hora/zona horaria\n- reboot / poweroff: reiniciar/apagar\n- passwd: cambiar contraseña\nNavegación y archivos\n- pwd: ruta actual\n- ls -lah: listar con detalles\n- cd <ruta>: cambiar de carpeta\n- mkdir -p <ruta>: crear carpetas\n- touch <archivo>: crear archivo vacío\n- cp -r <origen> <destino>: copiar\n- mv <origen> <destino>: mover/renombrar\n- rm -r <ruta>: borrar (con cuidado)\n- find <ruta> -name \"*.ext\": buscar por nombre\n- grep -R \"texto\" <ruta>: buscar texto en archivos\n- cat / less: ver archivos\n- head / tail -n 100: primeras/últimas líneas\n- nano / vim: editar\nPaquetes (APT)\n- sudo apt update: actualizar índices\n- sudo apt upgrade: actualizar paquetes\n- sudo apt full-upgrade: actualizar con cambios de dependencias\n- sudo apt install <paquete>: instalar\n- sudo apt remove <paquete>: desinstalar\n- sudo apt autoremove: limpiar dependencias\n- apt search <texto>: buscar\n- apt show <paquete>: info del paquete\nServicios y procesos\n- systemctl status <servicio>: estado\n- sudo systemctl start|stop|restart <servicio>: controlar\n- sudo systemctl enable|disable <servicio>: inicio automático\n- ps aux: procesos\n- top / htop: monitor\n- kill <pid> / kill -9 <pid>: terminar proceso\n- journalctl -xe / journalctl -u <servicio>: logs\nRed (diagnóstico rápido)\n- ip a: interfaces/IPs\n- ip r: rutas\n- ping -c 4 <host>: conectividad\n- ss -tulpn: puertos abiertos (sustituye a netstat)\n- curl -I <url> / wget <url>: probar/descargar\n- dig <dominio> / nslookup <dominio>: DNS\n- traceroute <host>: ruta\n- nmcli dev status / nmcli con show: NetworkManager\nAlmacenamiento\n- df -h: espacio en discos\n- du -sh <ruta>: tamaño de carpeta\n- lsblk: discos/particiones\n- sudo fdisk -l: particiones (detalle)\n- mount / umount: montar/desmontar\nCompresión\n- tar -czvf archivo.tar.gz <carpeta>: comprimir\n- tar -xzvf archivo.tar.gz: descomprimir\n- zip -r archivo.zip <carpeta> / unzip archivo.zip\nPermisos\n- chmod 644 <archivo>: permisos típicos archivo\n- chmod 755 <carpeta>: permisos típicos carpeta\n- chown -R <user>:<group> <ruta>: propietario\n- chmod +x <archivo>: dar ejecución\nSeguridad y pruebas de laboratorio\n• Nmap y Netcat · Diagnóstico de redes y conexiones.\n• Hashcat, Hydra y John the Ripper · Auditoría de autenticación.\n• Gobuster y Wfuzz · Pruebas de aplicaciones web.\n\nConsejo: si no recuerdas un comando, usa man <comando> o <comando> --help. Para buscar páginas de manual: apropos <palabra>."
  },
  {
    "id": "3",
    "type": "note",
    "title": "Puertos y servicios",
    "cat": "Redes",
    "body": "Puerto 0\nTCP en realidad no usa el puerto 0 para la comunicación de red, pero este puerto es bien conocido por los programadores de redes. Los programas de socket TCP usan el puerto 0 por convención para solicitar que el sistema operativo elija y asigne un puerto disponible. Esto evita que un programador tenga que elegir («codificar») un número de puerto que podría no funcionar bien para la situación.\nPuerto 21\nEl puerto 21 por norma general se usa para las conexiones a servidores FTP en su canal de control, siempre que no hayamos cambiado el puerto de escucha de nuestro servidor FTP o FTPES.\nPuerto 22\nPor normal general este puerto se usa para conexiones seguras SSH y SFTP, siempre que no hayamos cambiado el puerto de escucha de nuestro servidor SSH.\nPuerto 23\nTelnet, sirve para establecer conexión remotamente con otro equipo por la línea de comandos y controlarlo. Es un protocolo no seguro ya que la autenticación y todo el tráfico de datos se envía sin cifrar.\nPuerto 25\nEl puerto 25 es usado por el protocolo SMTP para él envió de correos electrónicos, también el mismo protocolo puede usar los puertos 26 y 2525.\nPuerto 53\nEs usado por el servicio de DNS, Domain Name System.\nPuerto 80\nEste puerto es el que se usa para la navegación web de forma no segura HTTP.\nPuerto 101\nEste puerto es usado por el servicio Hostname y sirve para identificar el nombre de los equipos.\nPuerto 110\nEste puerto lo usan los gestores de correo electrónico para establecer conexión con el protocolo POP3.\nPuerto 123\nEs un puerto utilizado por el NTP o Protocolo de tiempo en red, es uno de los protocolos más importantes a nivel de redes, ya que se utiliza para mantener los dispositivos sincronizados en Internet. Podemos incluso considerarlo vital, ya que, debido a la precisión de los relojes, facilitan mucho la interrelación de problemas de un dispositivo a otro.\nPuertos 137, 138 y 139\nEstos puertos son utilizados por el Protocolo NetBIOS o NBT, lo habréis escuchado mucho si trabajáis en redes en Windows, ya que ha sido durante mucho tiempo el protocolo TCP principal para interconectar los equipos que están bajo este sistema operativo, lógicamente se utiliza en la mayoría de las veces en combinación con el IP utilizando así la famosa combinación TCP/IP que todos conocemos en este mundillo.\nPuerto 143\nUsa el protocolo IMAP que es también usado por los gestores de correo electrónico.\nPuerto 179\nEs el puerto utilizado por el Protocolo de puerta de enlace fronteriza o BGP por sus siglas en inglés, es otro protocolo muy importante a nivel de redes, ya que, en su mayoría, es utilizado por los proveedores de servicio para ayudar a mantener las enormes tablas de enrutamiento que existen hoy en día. También es utilizado para procesar las inmensas cantidades de tráfico en las redes, por lo que es uno de los protocolos más utilizados en las redes públicas.\nPuerto 194\nAunque herramientas como aplicaciones de mensajería para teléfonos inteligentes y servicios como Slack y Microsoft Teams han reducido el uso de Internet Relay Chat, IRC sigue siendo popular entre personas de todo el mundo. Por defecto, IRC usa el puerto 194.\nPuerto 443\nEste puerto es también para la navegación web, pero en este caso usa el protocolo HTTPS que es seguro y utiliza el protocolo TLS por debajo.\nPuerto 445\nEste puerto es compartido por varios servicios, entre el más importante es el Active Directory.\nPuerto 587\nEste puerto lo usa el protocolo SMTP SSL y, al igual que el puerto anterior sirve para el envío de correos electrónicos, pero en este caso de forma segura.\nPuerto 591\nEs usado por Filemaker en alternativa al puerto 80 HTTP.\nPuerto 853\nEs utilizado por DNS over TLS.\nPuerto 990\nSi utilizamos FTPS (FTP Implícito) utilizaremos el puerto por defecto 990, aunque se puede cambiar.\nPuerto 993\nEl puerto 993 lo usa el protocolo IMAP SSL que es también usado por los gestores de correo electrónico para establecer la conexión de forma segura.\nPuerto 995\nAl igual que el anterior puerto, sirve para que los gestores de correo electrónico establezcan conexión segura con el protocolo POP3 SSL.\nPuerto 1194\nEste puerto está tanto en TCP como en UDP, es utilizado por el popular protocolo OpenVPN para las redes privadas virtuales.\nPuerto 1723\nEs usado por el protocolo de VPN PPTP.\nPuerto 1812\nSe utiliza tanto con TCP como con UDP, y sirve para autenticar clientes en un servidor RADIUS.\nPuerto 1813\nSe utiliza tanto con TCP como con UDP, y sirve para el accounting en un servidor RADIUS.\nPuerto 2049\nEs utilizado por el protocolo NFS para el intercambio de ficheros en red local o en Internet.\nPuertos 2082 y 2083\nEs utilizado por el popular CMS cPanel para la gestión de servidores y servicios, dependiendo de si se usa HTTP o HTTPS, se utiliza uno u otro.\nPuerto 3074\nLo usa el servicio online de videojuegos de Microsoft Xbox Live.\nPuerto 3306\n Puerto usado por las bases de datos MySQL.\nPuerto 3389\nEs el puerto que usa el escritorio remoto de Windows, muy recomendable cambiarlo.\nPuerto 4662 TCP y 4672 UDP\nEstos puertos los usa el mítico programa eMule, que es un programa para descargar todo tipo de archivos.\nPuerto 4899\n Este puerto lo usa Radmin, que es un programa para controlar remotamente equipos.\nPuerto 5000\nEs el puerto de control del popular protocolo UPnP, y que por defecto, siempre deberíamos desactivarlo en el router para no tener ningún problema de seguridad.\nPuertos 5400, 5500, 5600, 5700, 5800 y 5900\nSon usados por el programa VNC, que también sirve para controlar equipos remotamente.\nPuertos 6881 y 6969\nSon usados por el programa BitTorrent, que sirve para e intercambio de ficheros.\nPuerto 8080\nEs el puerto alternativo al puerto 80 TCP para servidores web, normalmente se utiliza este puerto en pruebas.\nPuertos 51400\n Es el puerto utilizado de manera predeterminada por el programa Transmission para descargar archivos a través de la red BitTorrent.\nPuerto 25565\nPuerto usado por el famoso videojuego Minecraft."
  },
  {
    "id": "notion-5",
    "type": "note",
    "title": "Programas interesantes",
    "cat": "Herramientas",
    "body": "Social-Engineer Toolkit (SET) · Simulación de ingeniería social.\nWireshark · Análisis de tráfico de red. https://www.wireshark.org/\nJohn the Ripper · Auditoría de contraseñas.\nAircrack-ng · Seguridad de redes inalámbricas.\nBurp Suite · Pruebas de seguridad web.\nNetcat · Conexiones de red.\nNmap · Inventario de redes.\nNikto · Evaluación de servidores web.\nMetasploit Framework · Entorno de pruebas de seguridad."
  },
  {
    "id": "notion-4",
    "type": "note",
    "title": "Páginas web de ayuda",
    "cat": "Recursos",
    "body": "GTFOBins · Catálogo sobre los riesgos de conceder privilegios a utilidades de Unix.\nReverse Shells · Referencia sobre conexiones inversas y diferencias entre sistemas operativos.\n\nComandos Linux · https://ciberninjas.com/chuleta-comandos-linux/"
  },
  {
    "id": "notion-6",
    "type": "note",
    "title": "Conceptos Básicos de una máquina",
    "cat": "Redes",
    "body": "Interfaces y conectividad\n\nifconfig: Muestra las interfaces de red activas y sus direcciones. En Kali dentro de la máquina virtual veréis las interfaces de la propia máquina virtual. El nombre puede variar.\n\nping -c 2 IP: El TTL indica cuánto le queda de vida al paquete IPv4 recibido. Cada router que lo reenvía lo reduce al menos en una unidad. Un valor de 64 por sí solo no identifica el sistema operativo. \n\nPuertos básicos\nConsulta «Puertos y servicios» para ver la lista completa, desde el puerto 0 hasta el 25565.\n\nConceptos de seguridad\n• Persistencia y sesiones de terminal. Una sesión interactiva y un mecanismo de acceso persistente son conceptos distintos.\n• Escalada de privilegios. Una configuración de permisos demasiado amplia puede dar a un usuario más acceso del previsto.\n• Fuzzing web. Las pruebas con entradas inesperadas ayudan a detectar errores de validación.\n• Vulnerabilidades. La versión de un servicio por sí sola no confirma que esté afectado. Conviene comprobar los avisos del fabricante y los parches aplicados."
  },
  {
    "id": "notion-ctf",
    "type": "note",
    "title": "Máquina TryHackMe",
    "cat": "CTF",
    "body": "Para conectarme a la VPN usar comando sudo openvpn Tri1s.ovpn estando dentro de la carpeta de Documentos.\n\nEl nombre del archivo corresponde al perfil de VPN original. Cada participante debe utilizar su propio archivo de configuración."
  },
  {
    "id": "notion-framework",
    "type": "note",
    "title": "Comandos básicos de Metasploit Framework",
    "cat": "CTF",
    "body": "Ayuda y consulta\n\nhelp · Muestra la ayuda de comandos.\nsearch · Busca módulos que coincidan con una palabra clave.\nshow options · Muestra las opciones del módulo."
  }
];
const original=base.slice();
for(const entry of library){
 const i=base.findIndex(x=>x.id===entry.id);
 if(i<0)base.push(entry);
 else base[i]={...base[i],body:base[i].body+'\n\n'+entry.body};
}
const previousBodies={
  "notion-1": "Navegación y directorios\n1. pwd : Muestra la ruta del directorio actual.\n2. ls -l : Lista detallada (permisos, dueño, tamaño, fecha)\n   1. ls : Lista los archivos y carpetas visibles del directorio actual.\n   2. ls -a : Incluye archivos ocultos.\n   3. ls -la : Muestra el listado detallado con permisos, incluidos los archivos ocultos.\n3. cd nombre_carpeta : Cambia de directorio.\n   1. cd .. : Sube al directorio padre. Si estás en /home/kali, pasas a /home.\n   2. cd / : Va al directorio raíz.\n   3. cd ~ : Va al directorio personal del usuario.\nUtilidades de la terminal\n1. ctrl+C : Envía una señal de interrupción (SIGINT) al grupo de procesos en primer plano. El programa puede manejarla y seguir ejecutándose.\n2. clear: Limpia la pantalla de la terminal.\n3. script /dev/null -c bash: Interfaz bash.\nsudo apt install fastfetch: Instalar FastFetch\nnano ~/.zshrc y al final de todo pegar:\nif command -v fastfetch >/dev/null 2>&1; then\nfastfetch\nfi\nArchivos y carpetas\n1. touch nombre_archivo.txt : Crea un archivo vacío si no existe. Si ya existe, actualiza sus fechas de acceso y modificación sin borrar el contenido.\n2. cat nombre_archivo.txt : Muestra el contenido de un archivo.\n3. head nombre_archivo.txt : Muestra las 10 primeras líneas del archivo.\n4. tail nombre_archivo.txt : Muestra las 10 últimas líneas del archivo.\n5. nano nombre_archivo.txt : Editar archivo de texto.\n6. cp nombre_archivo ruta_destino : Copia un archivo. Para copiar una carpeta con su contenido se usa cp -r.\n7. rm nombre_archivo : Elimina archivo.\n8. mkdir nombre_carpeta : Crea una carpeta.\n9. rmdir nombre_carpeta : Borra una carpeta vacía.\n10. rm -r nombre_carpeta : Borra una carpeta con todo su contenido.\n11. mv nombre_archivo nombre_nuevo: Mover un archivo o un directorio a una nueva ubicación.\n12. less nombre_archivo.txt :  Devuelve el contenido de un archivo página a página.\n    1. Barra espaciadora : Avanzar pág.\n    2. b : Retroceder pág.\n    3. Down arrow : Avanzar una línea.\n    4. Up arrow : Retroceder una línea.\n    5. q : Salir y volver a la ventana de terminal anterior.\nAutomatización y tareas programadas\n1. crontab -e : Abre la configuración de tareas programadas donde si se pueden crear comandos automatizados.\nInformación del sistema\n1. whoami : Muestra tu usuario actual.\n2. uname -a : Información del sistema y kernel.\n3. df -h : Espacio disponible en disco.\n4. free -h : Uso de la memoria RAM.\n5. top : Procesos en ejecución en tiempo real.\n6. ps aux : Lista de procesos activos.\nPermisos y usuarios\n1. chmod +x nombre_archivo : Cambia permisos.\n   1. +r: lectura (read)\n   2. +w: escritura (write)\n   3. +x: ejecución (execute)\n   Como dar o quitar permisos:\n   - Dar permisos: chmod u+rwx,g+rwx,o+rwx nombre_archivo.txt\n   - Quitar permisos: chmod u-rwx,g-rwx,o-rwx nombre_archivo.txt\n   - Si el archivo es oculto se pone un punto(.) antes del nombre ej: .nombre_archivo.txt\n2. chown  : Cambia la propiedad de un archivo o directorio. También se puede usar para cambiar la propiedad del usuario o grupo.\n   Chown\n   - Cambiar el usuario propietario de un archivo : sudo chown fgarcia nombre_archivo.txt\n   - Para cambiar el propietario de grupo a security : sudo chown :security nombre_archivo.txt (Se deben poner : antes de security para designarlo como nombre de grupo.\n3. sudo nombre_comando : Ejecuta como administrador.\n4. sudo su : Acceder a usuario administrador.\n5. useradd nombre : Añade usuario.\n   Useradd:\n   - -g : Establece el grupo por defecto del usuario, también llamado su grupo primario. Ejem: sudo useradd -g security fgarcia\n   - -G : Añade al usuario a grupos adicionales, también llamados grupos suplementarios o secundarios. Ejem:  sudo useradd -G finance,admin fgarcia\n6. userdel : Borra un usuario. No borra los archivos del directorio personal del usuario a menos que se utilice la opción -r\n7. passwd nombre_usuario : Cambia la contraseña de un usuario.\n8. usermod : Modifica las cuentas de usuario existentes. Los comandos -g y -G se pueden usar también si ya hay un usuario existente.\n   Usermod:\n   - Cambiar el grupo primario de un user existente: sudo usermod -g executive fgarcia.\n   - Añadir un suplementario a un user existente : sudo usermod -a -G marketing fgarcia.\n     - Si sólo se usa -G, lo que haya después de usermod sustituirá cualquier grupo suplementario existente.\n     - Si se usa -a -G garantiza que se añada los nuevos grupos y que no se sustituya.\n   - Otras opciones para usermod:\n     - -d : Cambia el directorio personal del usuario.\n     - -l : Cambia el nombre del usuario.\n     - -L : Bloquea la cuenta para que el usuario no pueda registrarse.\nRedes y conexión\n1. ping -c 2 google.com : Verifica conexión a internet.\n2. ifconfig o ip a : Muestra configuración de red.\n3. curl url : Descarga contenido desde una URL.\n4. wget url : Descargar archivos desde la web.\n5. nslookup \"pagina\" : Para ver la IP de una página web.\n6. sudo route -n : Escanea todos los dispositivos de tu red.\nBúsqueda\n1. find : Busca directorios y archivos que cumplan los criterios especificados.\n   comandos\n   -name o -iname : La diferencia entre las dos es que -name distingue entre mayúsculas y minúsculas e -iname no.\n   -mtime : Se usa para buscar archivos o directorios modificados por última vez en un perdiodo determinado de tiempo.\n2. grep \"texto\" nombre_archivo.txt : Busca dentro de un archivo.\n   PIPE |\n   - (pipe) | : Ayuda a encontrar directorios y archivos que contengan una palabra específica en sus nombres. Ejemplo: ls /home/analyst/reports | grep users, duevuelve los nombres de archivos y directorios del directorio REPORTS que contienen “users”.\n3. history : Lista los últimos comandos usados.\nGestión de paquetes / Software\nDPKG (Gestor base de Debian)\n1. dpkg -i nombre_paquete.deb: Instala un paquete .deb.\n2. dpkg -r nombre_paquete: Elimina un paquete (sin borrar configuraciones).\n3. dpkg -P nombre_paquete: Elimina completamente (incluye configuraciones).\n4. dpkg -l: Lista los paquetes instalados.\n5. dpkg -s nombre_paquete: Muestra información de un paquete.\napt / apt-get\n1. sudo apt update && sudo apt upgrade -y: Busca actualizaciones y las instala.\n2. sudo apt install nombre_paquete: Instala un paquete de repositorios.\n3. sudo apt remove nombre_paquete: Elimina un paquete.\n4. sudo apt purge nombre_paquete: Elimina paquete + archivos de configuración.\n5. sudo apt autoremove: Limpia paquetes no usados automáticamente.\n6. sudo apt autoremove —dry-run: Simulación de los paquetes que se van a borrar.\n7. apt search nombre: Busca paquetes en repositorios.\n8. apt show nombre_paquete: Muestra detalles del paquete.\nMantenimiento\n1. sudo apt-get install -f: Corrige dependencias rotas.\n2. sudo dpkg —configure -a: Reconfigura paquetes que quedaron a medias.\n3. sudo apt clean: Limpia caché de paquetes descargados.\n4. sudo apt autoclean: Limpia solo caché obsoleto.\n5. sudo dpkg-reconfigure locales: Cambiar idioma de Linux.\nSoporte integrado de Linux\n1. man : Muestra información sobre otros comandos y su funcionamiento.\n2. apropos : Busca en las descripciones de las páginas de manual una cadena específica.\n   1. apropos palabra_buscar : Busca la palabra especificada en las páginas de manual.\n   2. apropos -a palaba_buscar palabra_buscar : Se usa -a para obtener las páginas de manual que contengan esas palabras en sus descripciones.\n3. whatis : Muestra la descripción de un comando en un asola línea.\n[Comandos Linux](https://ciberninjas.com/chuleta-comandos-linux/)",
  "notion-3": "Sistema (básico)\n- sudo <comando>: ejecutar como admin\n- adduser <usuario> / deluser <usuario>: gestionar usuarios\n- usermod -aG sudo <usuario>: dar permisos sudo\n- id / groups: ver grupos\n- hostnamectl: ver/cambiar nombre del equipo\n- timedatectl: hora/zona horaria\n- reboot / poweroff: reiniciar/apagar\n- passwd: cambiar contraseña\nNavegación y archivos\n- pwd: ruta actual\n- ls -lah: listar con detalles\n- cd <ruta>: cambiar de carpeta\n- mkdir -p <ruta>: crear carpetas\n- touch <archivo>: crear archivo vacío\n- cp -r <origen> <destino>: copiar\n- mv <origen> <destino>: mover/renombrar\n- rm -r <ruta>: borrar (con cuidado)\n- find <ruta> -name \"*.ext\": buscar por nombre\n- grep -R \"texto\" <ruta>: buscar texto en archivos\n- cat / less: ver archivos\n- head / tail -n 100: primeras/últimas líneas\n- nano / vim: editar\nPaquetes (APT)\n- sudo apt update: actualizar índices\n- sudo apt upgrade: actualizar paquetes\n- sudo apt full-upgrade: actualizar con cambios de dependencias\n- sudo apt install <paquete>: instalar\n- sudo apt remove <paquete>: desinstalar\n- sudo apt autoremove: limpiar dependencias\n- apt search <texto>: buscar\n- apt show <paquete>: info del paquete\nServicios y procesos\n- systemctl status <servicio>: estado\n- sudo systemctl start|stop|restart <servicio>: controlar\n- sudo systemctl enable|disable <servicio>: inicio automático\n- ps aux: procesos\n- top / htop: monitor\n- kill <pid> / kill -9 <pid>: terminar proceso\n- journalctl -xe / journalctl -u <servicio>: logs\nRed (diagnóstico rápido)\n- ip a: interfaces/IPs\n- ip r: rutas\n- ping -c 4 <host>: conectividad\n- ss -tulpn: puertos abiertos (sustituye a netstat)\n- curl -I <url> / wget <url>: probar/descargar\n- dig <dominio> / nslookup <dominio>: DNS\n- traceroute <host>: ruta\n- nmcli dev status / nmcli con show: NetworkManager\nAlmacenamiento\n- df -h: espacio en discos\n- du -sh <ruta>: tamaño de carpeta\n- lsblk: discos/particiones\n- sudo fdisk -l: particiones (detalle)\n- mount / umount: montar/desmontar\nCompresión\n- tar -czvf archivo.tar.gz <carpeta>: comprimir\n- tar -xzvf archivo.tar.gz: descomprimir\n- zip -r archivo.zip <carpeta> / unzip archivo.zip\nPermisos\n- chmod 644 <archivo>: permisos típicos archivo\n- chmod 755 <carpeta>: permisos típicos carpeta\n- chown -R <user>:<group> <ruta>: propietario\n- chmod +x <archivo>: dar ejecución\nConsejo: si no recuerdas un comando, usa man <comando> o <comando> --help. Para buscar páginas de manual: apropos <palabra>.",
  "notion-5": "Wireshark · https://www.wireshark.org/\nBurp Suite\nNetcat\nNmap\nNikto\nMetasploit\nJohn the Ripper\nAircrack-ng\nSocial-Engineer Toolkit"
};
function includeLibrary(rows,updateOnly=false){
 const titles=new Set(rows.map(x=>x.title.trim().toLowerCase()));
 const ids=new Map(rows.map((x,i)=>[x.id,i]));
 const merged=rows.slice();
 for(const entry of base){
  if(ids.has(entry.id)){
   const i=ids.get(entry.id);
   if(original.includes(entry))continue;
   if(previousBodies[entry.id]===rows[i].body||original.some(x=>x.id===entry.id&&x.body===rows[i].body))
    merged[i]={...rows[i],body:entry.body};
  }else if((!updateOnly||['notion-4','notion-6','notion-ctf','notion-framework'].includes(entry.id))&&entry.id.startsWith('notion-')&&!titles.has(entry.title.toLowerCase())){
   merged.push(entry);
  }
 }
 return merged;
}
function upgrade(rows){
 return includeLibrary(rows,rows.some(x=>x.id.startsWith('notion-')));
}
let active=null, mode=false, page='home',timer,data=read(key,null)??upgrade(read("root.lab.v2",null)??read("root.lab.v1",base)),lang,theme,names,types;
const t=(es,en)=>lang==='en'?en:es;
const name=id=>esc(prefs(id).name),avatar=id=>esc(prefs(id).emoji);
const list=type=>data.filter(x=>x.type===type);
function btn(act,label,icon='',cls='btn'){
 return '<button type="button" class="'+cls+'" data-act="'+act+'">'+(icon?ic(icon):'')+label+'</button>'
}
function appearance(){
 const gate=read(prefKey('gate'),{}),p=active?prefs(active):gate;
 lang=p.lang||gate.lang||'es';theme=p.theme||gate.theme||'dark';
 document.documentElement.lang=lang;document.documentElement.dataset.theme=theme;
 document.title='/ROOT · '+t('Laboratorio','Lab');
 names=t({home:'Panel',ctf:'Máquinas CTF',note:'Apuntes',cmd:'Comandos',word:'Glosario',event:'Calendario'},
 {home:'Dashboard',ctf:'CTF machines',note:'Notes',cmd:'Commands',word:'Glossary',event:'Calendar'});
 types=t({ctf:'máquina',note:'apunte',cmd:'comando',word:'término',event:'sesión'},
 {ctf:'machine',note:'note',cmd:'command',word:'term',event:'session'});
 $('chat').innerHTML=ic('chat')+'ChatGPT';
 $('chat').title=t('Abrir ChatGPT en otra pestaña','Open ChatGPT in a new tab');
 $('chat').setAttribute('aria-label',$('chat').title);
}
const logo=ic('root')+'<span><b>/</b>ROOT</span>';
function picker(){
 const other=theme==='dark'?t('Tema claro','Light theme'):t('Tema oscuro','Dark theme');
 $('gate').innerHTML=`<div class="topbar"><div class="logo">${logo}</div>
 <div class="actions">${btn('lang',t('EN','ES'))}<button class="btn" aria-label="${other}" data-act="theme" title="${other}">${ic(theme==='dark'?'sun':'moon')}</button></div></div>
 <div class="chooser"><h1>${mode?t('Editar perfiles','Edit profiles'):t('¿Quién entra hoy?','Who’s here today?')}<span class="accent">_</span></h1>
 <div class="faces">${people.map(id=>btn((mode?'profile:':'enter:')+id,
 '<span class="portrait" aria-hidden="true"><span>'+avatar(id)+'</span>'+(mode?ic('edit'):'')+'</span><strong>'+name(id)+'</strong>','','face '+id)).join('')}</div>
 ${btn('manage',mode?t('Listo','Done'):t('Gestionar perfiles','Manage profiles'),mode?'':'edit','btn manage')}</div>`;
}
function show(title,html){
 modal.innerHTML='<div class="heading"><h2 id="modalTitle">'+esc(title)+'</h2><button aria-label="'+t('Cerrar','Close')+'" data-act="close">'+ic('close')+'</button></div>'+html;
 modal.setAttribute('aria-labelledby','modalTitle');modal.showModal()
}
const saveBtns=()=>'<div class="actions">'+btn('close',t('Cancelar','Cancel'))+'<button class="btn primary">'+t('Guardar','Save')+'</button></div>';
function profile(id){
 const p=prefs(id);
 show(t('Editar perfil','Edit profile'),`<form id="profileForm">
 <div class="profileHead"><span id="preview" class="mini ${id}">${avatar(id)}</span>
 <label>${t('Nombre','Name')}<input name="display" value="${name(id)}" maxlength="24" required></label></div>
 <fieldset><legend>Avatar</legend><div class="emojiGrid">${avatars.map(em=>`<label><input type="radio" name="emoji" value="${em}" ${em===p.emoji?'checked':''}><span>${em}</span></label>`).join('')}</div></fieldset>
 ${saveBtns()}</form>`);
 $('profileForm').onchange=e=>{if(e.target.name==='emoji')$('preview').textContent=e.target.value};
 $('profileForm').onsubmit=e=>{
 e.preventDefault();const f=new FormData(e.target),v=f.get('display').trim();
 if(!v||v.toLowerCase()===prefs(id==='a'?'b':'a').name.toLowerCase())return alert(t('Usad dos nombres distintos.','Choose two different names.'));
 if(persist(prefKey(id),{...prefs(id),name:v,emoji:f.get('emoji')})){modal.close();render()}
 }
}
function settings(){
 const choices=(k,options,value)=>options.map(([id,text,icon])=>`<label><input type="radio" name="${k}" value="${id}" ${value===id?'checked':''}><span>${icon?ic(icon):''}${text}</span></label>`).join('');
 show(t('Ajustes','Settings'),`<form id="options">
 <div class="profileHead"><span class="mini ${active}">${avatar(active)}</span><strong>${name(active)}</strong>${btn('profile:'+active,t('Editar perfil','Edit profile'),'edit')}</div>
 <fieldset><legend>${t('Idioma','Language')}</legend><div class="choices">${choices('lang',[['es','Español'],['en','English']],lang)}</div></fieldset>
 <fieldset><legend>${t('Tema','Theme')}</legend><div class="choices">${choices('theme',[['light',t('Claro','Light'),'sun'],['dark',t('Oscuro','Dark'),'moon']],theme)}</div></fieldset>
 <small>${t('Las preferencias se guardan por perfil en este navegador. La biblioteca es compartida.','Preferences are saved per profile in this browser. Both profiles share the library.')}</small>
 ${saveBtns()}</form>`);
 $('options').onsubmit=e=>{e.preventDefault();if(persist(prefKey(active),{...prefs(active),...Object.fromEntries(new FormData(e.target))})){modal.close();render()}}
}
function team(){
 show(t('Perfiles','Profiles'),people.map(id=>`<div class="row"><span class="mini ${id}">${avatar(id)}</span><div><h3>${name(id)}</h3><small>${list('ctf').filter(x=>x[id]).length} / ${list('ctf').length} CTF</small></div>${id===active?btn('profile:'+id,t('Editar','Edit'),'edit'):btn('enter:'+id,t('Entrar','Switch'))}</div>`).join('')+'<div class="actions">'+btn('switch',t('Cambiar perfil','Switch profile'),'people')+btn('settings',t('Ajustes','Settings'),'settings')+'</div>')
}
function toast(s){$('toast').textContent=s;clearTimeout(timer);timer=setTimeout(()=>$('toast').textContent='',2900)}
function save(next){
 if(persist(key,next)){data=next;modal.close();render();toast(t('Guardado en este navegador','Saved in this browser'))}
}
const tile=(k,col=colors[k])=>'<span class="tile" style="--color:'+col+'">'+ic(k)+'</span>';
const tag=x=>'<span class="tag '+(x[active]?'':'pending')+'">'+(x[active]?t('✓ Completada','✓ Completed'):t('Pendiente','Pending'))+'</span>';
const category=x=>x.type==='event'?new Date(x.cat+'T12:00').toLocaleDateString(lang):esc(x.cat);
const level=x=>lang==='en'&&x.level==='Fácil'?'Easy':esc(x.level);
function row(x){return btn('edit:'+x.id,tile(x.type)+'<div><h3>'+esc(x.title)+'</h3><small>'+category(x)+(x.level?' · '+level(x):'')+'</small></div>'+(x.type==='ctf'?tag(x):ic('chev')),'','row')}
function panel(k,title){const items=list(k).slice(0,3);return '<div class="box"><img alt="" style="width:100%;display:block" src="'+(k==='ctf'?'autores.png':'rutas.png')+'"><div class="heading"><h2>'+title+'</h2>'+btn('go:'+k,t(k==='ctf'?'Ver todas':'Ver todos','View all'),'','link')+'</div>'+(items.map(row).join('')||'<div class="empty">'+t('Sin registros','No entries')+'</div>')+'</div>'}
function metric(k,icon,n,label){return btn('go:'+k,tile(icon,colors[k])+'<div><small>'+label+'</small><strong>'+n+'</strong></div>','','metric')}
function dashboard(){
 const date=new Date().toLocaleDateString(lang,{weekday:'long',day:'numeric',month:'long'}).toUpperCase();
 return `<div class="hero"><div><div class="cap">${date}</div><h1>${t('Hola, ','Hi, ')}${name(active)}<span class="accent">_</span></h1><p>${t('Tu laboratorio de ciberseguridad','Your cybersecurity lab')}</p>${btn('new:note',t('Nuevo apunte','New note'),'plus','btn primary')}</div></div>
 <div class="metrics">${metric('ctf','cup',list('ctf').filter(x=>x[active]).length,t('CTF completados','Completed CTFs'))+metric('note','note',list('note').length,names.note)+metric('cmd','cmd',list('cmd').length,names.cmd)}</div>
 <div class="cols">${panel('ctf',t('Últimas máquinas','Recent machines'))+panel('note',t('Apuntes recientes','Recent notes'))}</div>`
}
function card(x){
 const text=esc(x.body.slice(0,200))+(x.body.length>200?'…':'');
 const ctf=x.type==='ctf',cmd=x.type==='cmd';
 return `<article class="card"><small>${names[x.type]} · ${category(x)}</small><h3>${esc(x.title)}</h3>
 ${ctf?'<div>'+tag(x)+' · '+level(x)+'</div>':''}
 ${cmd?'<pre>'+esc(x.body)+'</pre>':'<p>'+text+'</p>'}
 <div class="actions">${!cmd&&(x.body.length>200||x.type==='note')?btn('read:'+x.id,t('Leer','Read'),'note'):''}
 ${cmd?btn('copy:'+x.id,t('Copiar','Copy'),'copy'):''}
 ${ctf&&/^https:\/\//.test(x.url)?'<a class="btn" target="_blank" rel="noopener noreferrer" href="'+esc(x.url)+'">'+t('Abrir sala','Open room')+'</a>':''}
 ${btn('edit:'+x.id,t('Editar','Edit'),'edit')}</div></article>`
}
function render(){
 appearance();document.body.classList.toggle('picking',!active);
 if(!active){$('view').innerHTML='';$('rail').innerHTML='';return picker()}
 $('gate').innerHTML='';
 const nav=k=>btn('go:'+k,names[k],k,'nav '+(page===k?'active':''));
 $('rail').innerHTML=btn('go:home',logo,'','logo')+'<div class="cap">'+t('ESPACIO DE TRABAJO','WORKSPACE')+'</div>'+['home','ctf','event'].map(nav).join('')+'<div class="cap">'+t('BIBLIOTECA','LIBRARY')+'</div>'+['note','cmd','word'].map(nav).join('')+
 '<div class="bottom">'+btn('backup',t('Copias de seguridad','Backups'),'export','nav')+btn('settings',t('Ajustes','Settings'),'settings','nav')+btn('switch',t('Cambiar perfil','Switch profile'),'people','nav')+'<div class="local">● '+t('Guardado local','Local storage')+'</div></div>';
 $('people').innerHTML=btn('team','<span aria-hidden="true">'+avatar(active)+'</span><b>'+name(active)+'</b>','','who '+active);
 $('people').firstChild.setAttribute('aria-label',t('Perfil de ','Profile of ')+prefs(active).name);
 q.placeholder=t('Buscar en /ROOT','Search /ROOT');q.setAttribute('aria-label',q.placeholder);
 $('menu').setAttribute('aria-label',t('Menú','Menu'));
 $('crumb').innerHTML='<b>~</b> / '+names[page];const s=q.value.trim().toLowerCase();
 if(!s&&page==='home'){$('view').innerHTML=dashboard();return}
 let rows=s?data.filter(x=>[x.title,x.cat,x.body].join(' ').toLowerCase().includes(s)):list(page);
 if(!s&&page==='event')rows.sort((a,b)=>a.cat.localeCompare(b.cat));
 $('view').innerHTML='<div class="heading"><h1>'+(s?t('Resultados','Results')+' ('+rows.length+')':names[page])+'</h1>'+(s?btn('go:'+page,t('Cerrar búsqueda','Clear search'),'close'):btn('new:'+page,t('Añadir ','Add ')+types[page],'plus','btn primary'))+'</div>'+(rows.length?'<div class="grid">'+rows.map(card).join('')+'</div>':'<div class="empty box">'+(s?t('No hay coincidencias.','No matches.'):t('Aún no hay registros.','No entries yet.'))+'</div>')
}
function editor(k,x){
 const field=(n,label,kind='text',def='',req=true)=>'<label>'+label+'<input '+(req?'required':'')+' type="'+kind+'" name="'+n+'" value="'+esc(x?.[n]??def)+'"></label>';
 const check=id=>'<label><input type="checkbox" name="'+id+'" '+(x?.[id]?'checked':'')+'>'+name(id)+'</label>';
 const ctf=k==='ctf',event=k==='event';
 show((x?t('Editar ','Edit '):t('Añadir ','Add '))+types[k],`<form id="form">
 ${field('title',t('Título','Title'))}
 ${field('cat',event?t('Fecha','Date'):ctf?t('Plataforma','Platform'):t('Categoría','Category'),event?'date':'text',ctf?'TryHackMe':event?'':'General')}
 ${ctf?field('url',t('Enlace HTTPS','HTTPS link'),'url','',false)+field('level',t('Dificultad','Difficulty'),'text',t('Fácil','Easy'))+'<small>'+t('Completada por','Completed by')+'</small><div class="checks">'+people.map(check).join('')+'</div>':''}
 <label>${k==='cmd'?t('Comando','Command'):t('Contenido','Content')}<textarea name="body" rows="${k==='note'?12:4}">${esc(x?.body)}</textarea></label>
 <div class="actions">${x?btn('delete:'+x.id,t('Eliminar','Delete'),'','danger'):''}${saveBtns()}</div></form>`);
 $('form').onsubmit=e=>{
 e.preventDefault();const v=Object.fromEntries(new FormData(e.target));
 if(!v.title.trim()||!v.cat.trim())return alert(t('Completad los campos obligatorios.','Please fill in the required fields.'));
 if(v.url&&!/^https:\/\//.test(v.url))return alert(t('Usad un enlace HTTPS.','Use an HTTPS link.'));
 if(ctf){v.a=!!v.a;v.b=!!v.b}
 save([{...v,id:x?.id||crypto.randomUUID(),type:k},...data.filter(r=>r!==x)])
 }
}
function backup(){
 show(t('Copias de seguridad','Backups'),'<form><p>'+t('La copia contiene la biblioteca y el progreso de ambos perfiles en texto sin cifrar. Los ajustes personales se conservan aparte.','The unencrypted copy contains the library and progress for both profiles. Personal settings are kept separately.')+'</p>'+btn('download',t('Exportar JSON','Export JSON'),'export','btn primary')+'<label>'+t('Restaurar una copia de /ROOT','Restore a /ROOT backup')+'<input id="file" type="file" accept=".json"></label><small>'+t('La restauración sustituye los datos locales de ambos perfiles.','Restoring replaces local data for both profiles.')+'</small></form>');
$('file').onchange=async e=>{
 const file=e.target.files[0];if(!file)return;
 try{const a=JSON.parse(await file.text());
 if(!Array.isArray(a)||new Set(a.map(x=>x.id)).size!==a.length||!a.every(x=>typeof x.id==='string'&&/^[a-z0-9-]+$/.test(x.id)&&Object.hasOwn(types,x.type)&&['title','cat','body'].every(k=>typeof x[k]==='string')&&(x.type!=='ctf'||(typeof x.url==='string'&&typeof x.level==='string'&&typeof x.a==='boolean'&&typeof x.b==='boolean'))))throw Error();
 if(confirm(t('¿Sustituir el contenido local por '+a.length+' registros?','Replace local data with '+a.length+' entries?')))save(upgrade(a))
 }catch{alert(t('Copia de /ROOT no válida. No se han cambiado los datos.','Invalid /ROOT backup. Nothing was changed.'))}
}
}
document.addEventListener('click',async e=>{
 if(!e.target.closest('aside,#menu'))$('rail').classList.remove('open');
 const el=e.target.closest('[data-act]');if(!el)return;
 const [act,k]=el.dataset.act.split(':'),x=data.find(r=>r.id===k);
 $('rail').classList.remove('open');
 switch(act){
 case 'go':page=k;q.value='';render();window.scrollTo(0,0);break;
 case 'new':editor(k);break;
 case 'read':show(x.title,'<div style="white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.6">'+esc(x.body)+'</div>'+(x.id==='notion-g5'?'<img style="max-width:100%;margin-top:16px" src="particiones.png" alt="lsblk muestra los discos sda y sdb y sus particiones sda1 y sdb1">':''));break;
 case 'edit':editor(x.type,x);break;
 case 'close':modal.close();break;
 case 'delete':if(confirm(t('¿Eliminar «'+x.title+'»?','Delete “'+x.title+'”?')))save(data.filter(v=>v!==x));break;
 case 'copy':try{await navigator.clipboard.writeText(x.body);toast(t('Comando copiado','Command copied'))}catch{toast(t('Selecciona el texto para copiarlo','Select the text to copy it'))};break;
 case 'backup':backup();break;
 case 'download':{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));a.download='ROOT-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);break}
 case 'team':team();break;
 case 'manage':mode=!mode;picker();break;
 case 'profile':profile(k);break;
 case 'settings':settings();break;
 case 'enter':case 'switch':
 modal.close();active=k||null;mode=false;page='home';q.value='';$('toast').textContent='';
 if(active){const p=prefs(active);if(!p.lang||!p.theme)persist(prefKey(active),{lang,theme,...p})}
 render();window.scrollTo(0,0);break;
 case 'theme':case 'lang':
 persist(prefKey('gate'),{lang:act==='lang'?t('en','es'):lang,theme:act==='theme'?(theme==='dark'?'light':'dark'):theme});render();break
 }
});
$('menu').onclick=()=>$('rail').classList.toggle('open');
$('lens').innerHTML=ic('search');
q.oninput=render;document.onkeydown=e=>{
 if(modal.open||!active)return;
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();q.focus()}
 if(e.key==='Escape'){q.value='';render();$('rail').classList.remove('open')}
};
window.onstorage=e=>{
 if(e.key===key&&e.newValue){data=JSON.parse(e.newValue);render();toast(t('Cambios en otra pestaña','Data updated in another tab'))}
 if(e.key?.startsWith('root.pref.'))render()
};
render()

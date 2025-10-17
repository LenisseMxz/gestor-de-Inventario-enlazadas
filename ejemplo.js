/*
class Alumno{
    constructor(nombre, cuenta){
        this.nombre=nombre;
        this.cuenta=cuenta;
        this.sig=null;
    };
};

class Grupo{
    constructor(){
        this.primero=null;
    };
    agregar(nuevo){
        if(this.primero==null){
            this.primero=nuevo;
        }else{
            let temp=this.primero;
            while(temp.sig!=null){
                temp=temp.sig;
            };
            temp.sig=nuevo;
        };
    };
    listar(){
        let resp="";
        let temp=this.primero;
        while(temp!=null){
            resp += temp.nombre + " ";
            temp=temp.sig;
        };
        return resp;
    };
    agregarInicio(nuevo){
        nuevo.sig=this.primero;
        this.primero=nuevo;
    };
    extraerPrimero(){
        let exPrimero=this.primero;
        this.primero=this.primero.sig;
        exPrimero.sig=null;
        return exPrimero;
    };
};

let miGrupo = new Grupo();
let alumno1 = new Alumno("July", 1);
let alumno2 = new Alumno("George", 2);
let alumno3 = new Alumno("Carmen", 3);
let alumno0 = new Alumno("Jolie", 0)

miGrupo.agregar(alumno1);
miGrupo.agregar(alumno2);
miGrupo.agregar(alumno3);

miGrupo.agregarInicio(alumno0);

consolelog(miGrupo.extraerPrimero());
console.log(miGrupo.listar());
*/
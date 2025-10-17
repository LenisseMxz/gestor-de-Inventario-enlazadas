class Producto{

    constructor(codigo, nombre, cantidad, precio){
        this._codigo = codigo;
        this._nombre = nombre;
        this._cantidad = cantidad;
        this._precio = precio;
        this.sig = null;
    };

    infoHtml(){
        return `<p><strong>Codigo: </strong>${this._codigo}<br><strong>Nombre: </strong>${this._nombre}<br><strong>Cantidad: </strong>${this._cantidad}<br><strong>Precio: </strong>${this._precio}</strong></p>`;
    };

    get codigo(){
        return this._codigo;
    };

    get nombre(){
        return this._nombre;
    };

    get cantidad(){
        return this._cantidad;
    };

    get precio(){
        return this._precio;
    };
};
class Inventario{

    constructor(){
        this._primero = null;
    }

    agregar(nuevo){
        if(this._primero == null){
            this._primero = nuevo;
        }else{
            let temp = this._primero;
            while(temp.sig != null){
                temp = temp.sig;
            };
            temp.sig = nuevo;
        };
        return `<p><strong>Se añadió el siguiente producto:</strong><br><br></p>`;
    }

    eliminar(codigoProducto){
        let temp = this._primero;
        while(temp.codigo != codigoProducto){
            temp = temp.sig;
        }
        let producto = temp;
        if(producto == this._primero && producto.sig == null){
            this._primero = null;
        }else if(producto == this._primero && producto.sig != null){
            this._primero = producto.sig;
            producto.sig = null;
        }else{
            temp = this._primero;
            while(temp.sig != producto){
                temp = temp.sig;
            }
            temp.sig = producto.sig;
            producto.sig = null;
        }
        return `
        <p><strong>Se extrajo el siguiente producto:</strong><br><br>
        <strong>Codigo: </strong>${producto.codigo}<br>
        <strong>Nombre: </strong>${producto.nombre}<br>
        <strong>Cantidad: </strong>${producto.cantidad}<br>
        <strong>Precio: </strong>${producto.precio}</strong>
        </p>
        `;
    }

    listar(){
        let lista = "<p><strong>Lista de productos:</strong><br><br></p>";
        let temp = this._primero;
        while(temp != null){
            lista += `<p>${temp.nombre}<br></p>`;
            temp = temp.sig;
        };
        return lista;
    }

    buscar(codigoProducto){
        let temp = this._primero;
        while(temp.codigo != codigoProducto){
            temp = temp.sig;
        }
        let producto = temp;
        return `
        <p><strong>Producto encontrado:</strong><br><br>
        <strong>Codigo: </strong>${producto.codigo}<br>
        <strong>Nombre: </strong>${producto.nombre}<br>
        <strong>Cantidad: </strong>${producto.cantidad}<br>
        <strong>Precio: </strong>${producto.precio}</strong>
        </p>
        `;
    }

    insertar(producto, posicion){
        let temp = this._primero;
        let contador = 1;
        while(contador != posicion){
            temp = temp.sig;
            contador++;
        }
        if(temp == this._primero && temp.sig == null){
            this._primero = producto;
        }else if(temp == this._primero && temp.sig != null){
            producto.sig = temp;
            this._primero = producto;
        }else{
            producto.sig = temp;
            temp = this._primero;
            while(temp.sig != producto.sig){
                temp = temp.sig;
            }
            temp.sig = producto;
        }
        return `<p><strong>Se insertó en la posición ${posicion} el siguiente producto:</strong><br><br></p>`;
    }

    agregarInicio(nuevo){
        nuevo.sig = this._primero;
        this._primero = nuevo;
        return `<p><strong>Se añadió al inicio el siguiente producto:</strong><br><br></p>`;
    }

    extraerPrimero(){
        let exPrimero = this._primero;
        this._primero = this._primero.sig;
        exPrimero.sig = null;
        return `
        <p><strong>Se extrajo el siguiente producto:</strong><br><br>
        <strong>Codigo: </strong>${exPrimero.codigo}<br>
        <strong>Nombre: </strong>${exPrimero.nombre}<br>
        <strong>Cantidad: </strong>${exPrimero.cantidad}<br>
        <strong>Precio: </strong>${exPrimero.precio}</strong>
        </p>
        `;
    }
}
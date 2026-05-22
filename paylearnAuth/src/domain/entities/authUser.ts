export class AuthUser {
    private id: string
    private email: string
    private name: string
    private senha: string

    constructor(id: string, email: string, name: string, senha: string){
        this.id = id;
        this.email = email;
        this.name = name;
        this.senha = senha;

        this.validarSenha();
    }


    validarSenha(): void{
        if(!this.senha){
            throw new Error("Senha inválida");
        }

        if((this.senha.length) < 8){
            throw new Error("Senha inválida")
        }
    }

}
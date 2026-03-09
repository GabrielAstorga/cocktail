import { Bebidas } from "@/type"



export const ChardId =(params:{bebida:Bebidas })=> {

    return (
        <div className=" idContain">

            <h2> {params.bebida.strDrink}</h2>


            <img
            src={params.bebida.strDrinkThumb}
            width={80}
            height={80}
            />

            




        </div>
    )

}
import { Bebidas } from "@/type";
import Link from "next/link";




export const ChardCocktail = (params:{bebida:Bebidas}) => {


    return (
        <div className="mainContainer">
            <div className="bebidasContainer">
            <h2>{params.bebida.strDrink}</h2>
            <Link href={`/${params.bebida.idDrink}`}>
                <img
          src={params.bebida.strDrinkThumb ?? ""}
          alt={params.bebida.strDrink}
          
          width={100}
          height={100}
        />
        </Link>
                
            </div>
        </div>
    )
}
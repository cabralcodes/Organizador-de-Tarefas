import style from "./Card.module.css"
function Card(){
    return <>
        <div className={style.container} >
            <h2>NomeTarefa</h2>
            <p className={style.data}>Data</p>
        </div>
    </>
}

export default Card;

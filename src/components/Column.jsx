import Card from "./Card";
import styles from "./column.module.css"
function Column({name = "Default"}){
    return <>
    <div className={styles.column}>
        <header>{name}</header>
        <div>
        <Card/>
        </div>
    </div>
    
    </>
}
export default Column;

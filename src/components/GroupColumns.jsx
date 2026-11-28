import Column from "./Column";
import style from "../components/GroupColumns.module.css";
function GroupColumns() {
    return <>
    <div className={style.container}>
    <Column name="Tarefas Pendentes" />
    <Column name = "Tarefas em Andamento"/>
    <Column name = "Tarefas Concluidas"/>
    </div>
    </>

}

export default GroupColumns;


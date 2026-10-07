import Columns from "./Column";
function GroupColumns() {
    return <>
    <div>
    <Columns name="Tarefas Pendentes" />
    <Columns name = "Tarefas em Andamento"/>
    <Columns name = "Tarefas Concluidas"/>
    </div>
    </>

}

export default GroupColumns;


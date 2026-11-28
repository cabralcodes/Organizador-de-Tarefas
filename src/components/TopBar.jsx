import style from './TopBar.module.css';
function TopBar(){
    return (
        <div className={style.container}>
            <h1>Organizador de Tarefas</h1>
            <input type="text" placeholder="Pesquisar..."/>
            <button>Adicionar Tarefa</button>
        </div>
    )
}

export default TopBar;

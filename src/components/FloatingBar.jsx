import style from "./FloatingBar.module.css";
function FloatingBar(){
    return <>
    <div className={style.container}>
            <button><img src="../src/assets/icons/home-icon.png" alt="Home" /></button>
            <button><img src="../src/assets/icons/pomodoro-icon.png" alt="Pomodoro" /></button>
            <button><img src="../src/assets/icons/sidebar-tasks.png" alt="Notas" /></button>
            <button><img src="../src/assets/icons/ia-icon.png" alt="IA" /></button>
            <button><img src="..src/assets/icons/config-icon.png" alt="Config" /></button>
            <button><img src="../src/assets/icons/avatar_mc.png" alt="MeuavAtar" /></button>
    </div>
    </>
}

export default FloatingBar;

import classes from './Loader.module.css'

export const Loader = () => {
    return (
        <div className={classes.wrapper} role="status" aria-label="Загрузка">
            <div className={classes.spinner} />
        </div>
    )
}
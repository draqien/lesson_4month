import classes from './InfoBlock.module.css'

export const InfoBlock = () => {
    return (
        <div className={classes.info_block}>
            <section className={classes.info_block__section} id='services'>
                <span className={classes.info_block__label}>Услуги</span>
                <h2 className={classes.info_block__title}>Берём заботы на себя</h2>

                <ol className={classes.info_block__services}>
                    <li>
                        <h3>Подбор жилья</h3>
                        <p>Находим варианты под ваш бюджет, район и образ жизни.</p>
                    </li>
                    <li>
                        <h3>Проверка документов</h3>
                        <p>Изучаем историю объекта и права собственника до сделки.</p>
                    </li>
                    <li>
                        <h3>Сопровождение сделки</h3>
                        <p>Помогаем с договором, расчётами и передачей ключей.</p>
                    </li>
                </ol>
            </section>

            <section className={classes.info_block__section} id='about'>
                <div className={classes.info_block__about}>
                    <div>
                        <h2 className={classes.info_block__title}>О нас</h2>
                        <p>
                            «Уютный дом» помогает покупать и продавать жильё спокойно:
                            честно рассказываем о плюсах и минусах каждого объекта
                            и остаёмся на связи после сделки.
                        </p>
                    </div>
                    <a className={classes.info_block__button} href='#contacts'>Получить консультацию</a>
                </div>
            </section>
        </div>
    )
}
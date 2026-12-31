import classes from './AboutHero.module.css'

export const AboutHero = () => {
    return (
        <section className={classes.hero}>
            <div className={classes.hero__container}>
                <div className={classes.hero__content}>
                    <span className={classes.hero__badge}>О компании</span>

                    <h1 className={classes.hero__title}>
                        Мы помогаем найти не просто жильё, а <span>свой дом</span>
                    </h1>

                    <p className={classes.hero__text}>
                        «Уютный дом» — команда специалистов по недвижимости, которая
                        10 лет сопровождает покупку, продажу и аренду. Честно говорим
                        о плюсах и минусах каждого объекта и остаёмся на связи после сделки.
                    </p>

                    <div className={classes.hero__actions}>
                        <a className={classes.hero__button} href='#services'>Познакомиться с услугами</a>
                        <a className={classes.hero__link} href='#contacts'>Связаться с нами</a>
                    </div>

                    <ul className={classes.hero__stats}>
                        <li><strong>10 лет</strong><span>на рынке</span></li>
                        <li><strong>1 200+</strong><span>объектов в базе</span></li>
                        <li><strong>850</strong><span>счастливых семей</span></li>
                    </ul>
                </div>

                <div className={classes.hero__visual}>
                    <img
                        className={classes.hero__image}
                        src='https://images.unsplash.com/photo-1706808849777-96e0d7be3bb7?auto=format&fit=crop&q=70&w=900&h=1000'
                        alt='Современный дом с большим двором'
                        loading='eager'
                    />

                    <div className={classes.hero__card}>
                        <span className={classes.hero__cardIcon} aria-hidden='true'>🏡</span>
                        <div>
                            <strong>98% клиентов</strong>
                            <span>рекомендуют нас друзьям</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
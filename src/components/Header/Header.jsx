import classes from './Header.module.css'
import { Button, Modal, ModalForm } from '../index.js'
import { useState } from 'react'
import { Link } from 'react-router'

export const Header = () => {
    const [open, setOpen] = useState(false)

    const openModal = () => {
        setOpen(true)
    }

    const closeModal = () => {
        setOpen(false)
    }

    const links = [
        {
            text: 'Главная',
            href: '/'
        },
        {
            text: 'О нас',
            href: '/about'
        },
        {
            text: 'Каталог',
            href: '/catalog'
        },
        {
            text: 'Контакты',
            href: '#contacts'
        }
    ]

    return (
        <header className={classes.header}>
            <div className={classes.header__container}>
                <a className={classes.header__logo} href='#'>
                    <svg viewBox='0 0 32 32' width='32' height='32' aria-hidden='true'>
                        <rect width='32' height='32' rx='9' fill='#2f6f5e' />
                        <path d='M7 16 L16 8 L25 16 V24 H19 V18 H13 V24 H7 Z' fill='#fffaf2' />
                    </svg>
                    <span>Уютный дом</span>
                </a>

                <nav className={classes.header__nav} aria-label='Основное меню'>
                    {
                        links.map(link => (
                            link.href.startsWith('#') ? (
                                <a key={link.href} href={link.href}>
                                    {link.text}
                                </a>
                            ) : (
                                <Link key={link.href} to={link.href}>
                                    {link.text}
                                </Link>
                            )
                        ))
                    }
                </nav>

                <Button text='Оставить заявку' onClick={openModal} />
            </div>

            <Modal isOpen={open} title='Оставьте заявку' onClose={closeModal}>
                <ModalForm />   
            </Modal>
        </header>
    )
}
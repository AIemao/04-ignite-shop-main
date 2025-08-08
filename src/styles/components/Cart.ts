import { styled } from '../index'

export const CartContainer = styled('div', {
    position: 'fixed',
    top: 0,
    right: 0,
    bottom: 0,
    width: '480px',
    background: '$gray800',
    zIndex: 999,
    padding: '3rem',
    display: 'flex',
    flexDirection: 'column',
    boxShadow: '-4px 0px 30px rgba(0, 0, 0, 0.8)',
    transform: 'translateX(0)',
    transition: 'transform 0.3s ease-in-out',

    '@media (max-width: 768px)': {
        width: '100vw',
        padding: '1.5rem',
    },
})

export const CartContent = styled('div', {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
})

export const CartHeader = styled('header', {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '2rem',

    h2: {
        fontSize: '$lg',
        color: '$gray100',
        fontWeight: 'bold',
    },
})

export const CloseButton = styled('button', {
    background: 'transparent',
    border: 0,
    color: '$gray300',
    cursor: 'pointer',

    '&:hover': {
        color: '$gray100',
    },
})

export const CartItems = styled('div', {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
    overflowY: 'auto',
    marginBottom: '2rem',

    '&::-webkit-scrollbar': {
        width: '8px',
    },

    '&::-webkit-scrollbar-track': {
        background: '$gray700',
        borderRadius: '4px',
    },

    '&::-webkit-scrollbar-thumb': {
        background: '$gray500',
        borderRadius: '4px',
    },
})

export const CartItem = styled('div', {
    display: 'flex',
    gap: '1.25rem',
    alignItems: 'flex-start',
})

export const ItemImage = styled('div', {
    width: '94px',
    height: '94px',
    background: 'linear-gradient(180deg, #1ea483 0%, #7465d4 100%)',
    borderRadius: 8,
    padding: '0.25rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',

    img: {
        objectFit: 'cover',
    },
})

export const ItemDetails = styled('div', {
    display: 'flex',
    flexDirection: 'column',
    flex: 1,

    '> span': {
        fontSize: '$md',
        color: '$gray300',
        lineHeight: 1.6,
    },

    '> strong': {
        fontSize: '$md',
        color: '$gray100',
        fontWeight: 'bold',
        marginTop: '0.25rem',
    },
})

export const ItemActions = styled('div', {
    marginTop: '0.5rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',

    '> div': {
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',

        '> span': {
            color: '$gray100',
            fontSize: '$sm',
            fontWeight: 'bold',
            minWidth: '1rem',
            textAlign: 'center',
        },
    },
})

export const QuantityButton = styled('button', {
    background: 'transparent',
    border: 0,
    color: '$green500',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '0.25rem',

    '&:hover:not(:disabled)': {
        color: '$green300',
    },

    '&:disabled': {
        color: '$gray500',
        cursor: 'not-allowed',
    },
})

export const RemoveButton = styled('button', {
    background: 'transparent',
    border: 0,
    color: '$green500',
    cursor: 'pointer',
    fontSize: '$sm',
    fontWeight: 'bold',

    '&:hover': {
        color: '$green300',
    },
})

export const CartFooter = styled('footer', {
    marginTop: 'auto',
})

export const CartSummary = styled('div', {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    marginBottom: '3rem',

    '> div': {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',

        '> span': {
            fontSize: '$md',
            color: '$gray100',
        },

        '> strong': {
            fontSize: '$md',
            color: '$gray100',
            fontWeight: 'bold',
        },

        '&:last-child': {
            '> span, > strong': {
                fontSize: '$lg',
            },
        },
    },
})

export const CheckoutButton = styled('button', {
    width: '100%',
    backgroundColor: '$green500',
    border: 0,
    color: '$white',
    borderRadius: 8,
    padding: '1.25rem',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '$md',

    '&:disabled': {
        opacity: 0.6,
        cursor: 'not-allowed',
    },

    '&:not(:disabled):hover': {
        backgroundColor: '$green300',
    },
})

export const EmptyCart = styled('div', {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',

    p: {
        color: '$gray300',
        fontSize: '$md',
    },
})

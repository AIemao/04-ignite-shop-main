import { styled } from '../index'

export const CartButtonContainer = styled('button', {
    position: 'relative',
    background: '$gray800',
    border: 0,
    borderRadius: 6,
    padding: '0.75rem',
    cursor: 'pointer',
    color: '$gray300',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',

    '&:hover': {
        color: '$gray100',
    },
})

export const CartItemCount = styled('span', {
    position: 'absolute',
    top: '-8px',
    right: '-8px',
    background: '$green500',
    color: '$white',
    borderRadius: '50%',
    width: '24px',
    height: '24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '0.75rem',
    fontWeight: 'bold',
    border: '3px solid $gray900',
})

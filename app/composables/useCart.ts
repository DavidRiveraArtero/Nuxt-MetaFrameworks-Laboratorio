type Reserva = {
    house: House
    totalPrice: number
}

export const UseCart = () => {
    const reservas = useState<Reserva[]>('reservas', () => [])

    function addReserva(house:House, days:number) {
        const existeReserva = reservas.value.find((r) => r.house.id === house.id )
       
        if(existeReserva && days > 0){
            console.log(reservas.value)
            existeReserva.totalPrice += house.price * days
            return
        }
        if(!existeReserva){
            reservas.value.push({house, totalPrice:house.price})
       
        }
         console.log(reservas.value)
    }

    function removeReserva(house:House){
        const existeReserva = reservas.value.find((r) => r.house.id === house.id)
        if(existeReserva){
            existeReserva!.totalPrice -= house.price
        }
        
        if(existeReserva?.totalPrice == 0){
            reservas.value = reservas.value.filter((i) => i.house.id !== house.id)
        }
    }
    


    return {reservas, addReserva, removeReserva}
}
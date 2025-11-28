interface IButton {
	light?: boolean
}

export const ButtonComponent = ({ light = false }: IButton) => {
	const classButton = `${
		light ? 'bg-zinc-50' : 'bg-blue-600'
	} cursor-pointer w-[100%] text-[#fff] hover:opacity-[0.8] p-2 rounded`
	return (
		<button className={classButton} type='submit'>
			Продолжить
		</button>
	)
}

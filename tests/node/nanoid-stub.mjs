let n = 0
export const nanoid = () => 'id' + (++n).toString(36)

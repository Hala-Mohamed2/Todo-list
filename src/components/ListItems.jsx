import Item from '../components/Item'

export default function ListItems({items,onToggleItem , onDeleteItem}) {
return (
    <ul>
        {items.map((item)=>{
            const  {id , describtion , selected} = item
            return <Item key={id} id={id} describtion={describtion}
            selected={selected} onToggleItem={onToggleItem} onDeleteItem={onDeleteItem}/>
        })}
    </ul>
)
}

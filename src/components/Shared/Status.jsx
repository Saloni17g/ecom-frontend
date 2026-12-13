const Status= ({text,icon:Icon,Base,bg,color})=>{
    return (
        <div className={`${bg} ${color} px-2 py-2 font-medium rounded flex items-center gap-1`}> 
            {text} <Icon size={15}/>
        </div>
    )
}

export default Status;
function buttonClick(){
    alert ("Button was clicked");
}
function howerFn(){
    console.log("kisne hower kiya ");
}

export default function Button(){
    return (
        <>
        <button onClick={buttonClick}> "HEllo hii" </button>
        <p onMouseOver = {howerFn}>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Accusantium cum, tempore optio consequatur nostrum inventore eius, labore ducimus ratione, nihil sunt provident consequuntur eveniet sequi voluptate non dolore debitis quia?</p>
        </>
    );
}
// function ProfileCard(props) {
//     return (
//         <div className="profile-card">
//             <img src={props.image} alt="profile" width={100} />
//             <h2>name: {props.name}</h2>
//             <p>{props.bio}</p>
//             </div>
//     )
// }
//  export default ProfileCard

function ProductCard(props) {
    return (
        <div className="product-card">
            <img src={props.image} alt="product" width="100" />
            <h2>{props.name}</h2>
            <p>багасы: {props.price}₸</p>
            </div>
    )
}
 export default ProductCard

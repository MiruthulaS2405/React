function cards(){
    const courses = [
        { id:"1", name: "Java Programming", inst_name:"Miruthula",duration:"8hrs 33mins", rating:"4.6", price: "₹999", image:"https://techworm.net/programming/wp-content/uploads/2018/08/Untitled.png"},
        { id:"2", name: "Python and Data Structure", inst_name:"Nivetha", duration:"9hrs 53mins",rating:"4.8", price: "₹1,799", image:"https://media.geeksforgeeks.org/wp-content/uploads/20211021164218/pythondatastructuresmin.png"},
        { id:"3", name: "Web Dev Bootcamp", inst_name:"Kanesa", duration:"5hrs 53mins",rating:"4.3", price: "₹899", image:"https://media.geeksforgeeks.org/wp-content/cdn-uploads/20210310114057/web-development-image.png"},
        { id:"4", name: "MERN Stack Bootcamp", inst_name:"Pavisha", duration:"12hrs 18mins", rating:"4.5", price: "₹1,599", image:"https://tse1.mm.bing.net/th/id/OIP.S1auNqB46JiSznGsVhiekQHaEK?rs=1&pid=ImgDetMain&o=7&rm=3"},
        { id:"5", name: "MySQL Tutorial", inst_name:"Kanishkaa", duration:"3hrs 59mins", rating:"4.2",price: "₹699", image:"https://tse1.mm.bing.net/th/id/OIP.Chtl5tT3fdal1_M4Zqor5wHaEM?rs=1&pid=ImgDetMain&o=7&rm=3"},
        { id:"5", name: "Digital Marketing", inst_name:"Pooja", duration:"2hrs 49mins", rating:"4.8",price: "₹799", image:"https://tse4.mm.bing.net/th/id/OIP.YKCmAPlUUhwyebVEMHcoewHaEK?rs=1&pid=ImgDetMain&o=7&rm=3"}
    ]

    const items= courses.map(course=>
        <div className="cards" key={course.id}>
            <img src={course.image} alt={course.name} className="card_image"/>
            <h2 className="card_title">Name: {course.name}</h2>
            <p> Instructor Name: {course.inst_name}</p>
            <p> Duration: {course.duration}</p>
            <p> Rating: {course.rating}⭐</p>
            <p className="card_price">Price: {course.price}</p>
        </div>

    )

    return (
        <div className="card_container">
            {items}
        </div>
    );
}

export default cards;
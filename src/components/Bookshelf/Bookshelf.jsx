import { useState } from 'react';


const Bookshelf = () => {

    const [books, setBooks] = useState([
  { title: 'Fourth Wing', author: 'Rebecca Yarros' },
  { title: 'The Lion, the Witch and the Wardrobe', author: 'C.S. Lewis' },
]);

const [newBook, setNewBook] = useState({ title: '', author: '' });

const handleInputChange = (event) => {
    setNewBook({...newBook, [event.target.name] : event.target.value})
}
function handleSubmit(event){
    event.preventDefault();
    setBooks([...books, newBook])
    setNewBook({title: '', author:''})
}
  return (
    <div className="bookshelfDiv">
      <div className="formDiv">
        <h3>Add a Book</h3>
        <form onSubmit={handleSubmit}>
            <label htmlFor="title">title:</label>
            <input type="text" id='title' name='title' value={newBook.title} onChange={handleInputChange} />
             <label htmlFor="author">Author:</label>
            <input type="text" id='author' name='author' value={newBook.author} onChange={handleInputChange} />
            <button type='submit' >Add Book</button>
        </form>
      </div>
      <div className="bookCardsDiv">
        {books.map((oneBook)=>(
          <div key={oneBook.title} className="bookCard">
              <h3>{oneBook.title}</h3>
             <p>{oneBook.author}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Bookshelf;
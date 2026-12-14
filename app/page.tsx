import { getNotes } from "./services/notes";

const Home = async () => {
  console.log("hello next.js");
  const notes = await getNotes(false);
  return (
    <div>
      <div>
        <h2>Notes</h2>
        <ul>
          {notes.map((note) => (
            <li key={note.id}>
              {note.content} {note.important && <strong>(important)</strong>}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
export default Home;

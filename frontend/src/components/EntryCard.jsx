import { deleteEntry } from '../fetch-helpers';

const EntryCard = ({ entry, loadEntries }) => {

  const handleDelete = async () => {
    const { error } = await deleteEntry(entry.id);
    if (error) {
      console.error(error);
      return;
    }
    await loadEntries();
  };

  return (
    <div>
      <h2>{entry.title}</h2>
      <p>{entry.date}</p>
      <p>{entry.mood}</p>
      <p>{entry.content}</p>

      <button onClick={handleDelete}>
        Delete
      </button>
    </div>
  );
};

export default EntryCard;


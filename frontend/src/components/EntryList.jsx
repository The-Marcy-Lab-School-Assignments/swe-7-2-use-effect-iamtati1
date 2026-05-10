import EntryCard from './EntryCard';

const EntryList = ({ entries, loadEntries }) => {
  return (
    <div>
      {entries.map((entry) => (
        <EntryCard
          key={entry.id}
          entry={entry}
          loadEntries={loadEntries}
        />
      ))}
    </div>
  );
};

export default EntryList;



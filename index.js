const express = require('express');
const app = express();

app.use(express.json());

let notes = [];

//GET all notes
app.get('/notes', (req, res) => {
	res.json(notes);
})

//POST a new note
app.post('/notes', (req, res) => {
	const {text} = req.body;

	const newNote = {
		id: notes.length+1,
		text
	};

	notes.push(newNote);

	res.json({
		message: 'Note Added',
		note: newNote
	});
});

const PORT = 3000;

app.listen(PORT, () => {
	console.log(`Server running on port ${PORT}`);
});
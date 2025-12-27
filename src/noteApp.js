import { useState } from "react";
import { Container, Row, Col, Form, Button, Table, Alert } from "react-bootstrap";

const Hook4 = () => {

    let [userlist, updateuser] = useState([{ title: "Shopping List", description: "Buy milk, eggs", date: "2025-12-01", tag: "Personal" }]);

    let [title, pickTitle] = useState("");
    let [description, pickDescription] = useState("");
    let [date, pickDate] = useState("");
    let [tag, pickTag] = useState("");

    let [msg, updatemsg] = useState("Enter Note Details");
    let [userindex, updateindex] = useState(-1);
    let [mybtn, updatebtn] = useState("Save Note");

    const save = () => {
        let newNote = { title: title, description: description, date: date, tag: tag };

        if (!title || !description || !date || !tag) {
            updatemsg("⚠️ All fields are required!");
        } else {
            if (userindex !== -1) {
                userlist[userindex] = newNote;
                updateuser([...userlist]);
                updateindex(-1);
                updatebtn("Save Note");
                updatemsg("🟢 Note Updated Successfully");
            } else {
                updateuser([...userlist, newNote]);
                updatemsg("🟢 Note Added Successfully");
            }

            pickTitle("");
            pickDescription("");
            pickDate("");
            pickTag("");
        }
    };

    const deleteuser = index => {
        userlist.splice(index, 1);
        updateuser([...userlist]);
    };

    const edituser = (note, index) => {
        updatebtn("Update Note");
        updateindex(index);
        pickTitle(note.title);
        pickDescription(note.description);
        pickDate(note.date);
        pickTag(note.tag);
    };

    return (
        <Container className="p-4">
            <h2 className="text-center mb-3">Responsive Note App</h2>

            <Alert variant={msg.includes("⚠️") ? "danger" : "success"} className="text-center">
                {msg}
            </Alert>

            {/* Responsive Form */}
            <Form className="border p-3 rounded shadow-sm bg-light">
                <Row className="g-3">
                    <Col xs={12} md={6}>
                        <Form.Control
                            placeholder="Enter Note Title"
                            value={title}
                            onChange={e => pickTitle(e.target.value)}
                        />
                    </Col>

                    <Col xs={12} md={6}>
                        <Form.Control
                            placeholder="Enter Description"
                            value={description}
                            onChange={e => pickDescription(e.target.value)}
                        />
                    </Col>

                    <Col xs={12} md={6}>
                        <Form.Control
                            type="date"
                            placeholder="Select Date"
                            value={date}
                            onChange={e => pickDate(e.target.value)}
                        />
                    </Col>

                    <Col xs={12} md={6}>
                        <Form.Control
                            placeholder="Enter Tag (e.g., Work, Personal)"
                            value={tag}
                            onChange={e => pickTag(e.target.value)}
                        />
                    </Col>

                    <Col xs={12} className="text-center">
                        <Button variant="primary" onClick={save} className="w-100">
                            {mybtn}
                        </Button>
                    </Col>
                </Row>
            </Form>

            <hr />

            {/* Responsive Table */}
            <div className="table-responsive">
                <Table striped bordered hover className="mt-3 shadow-sm">
                    <thead className="table-dark">
                        <tr>
                            <th>#</th>
                            <th>Title</th>
                            <th>Description</th>
                            <th>Date</th>
                            <th>Tag</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {userlist.map((note, i) => (
                            <tr key={i}>
                                <td>{i + 1}</td>
                                <td>{note.title}</td>
                                <td>{note.description}</td>
                                <td>{note.date}</td>
                                <td>{note.tag}</td>
                                <td>
                                    <Button
                                        size="sm"
                                        variant="warning"
                                        onClick={() => edituser(note, i)}
                                    >
                                        Edit
                                    </Button>{" "}
                                    <Button
                                        size="sm"
                                        variant="danger"
                                        onClick={() => deleteuser(i)}
                                    >
                                        Delete
                                    </Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            </div>
        </Container>
    );
};

export default Hook4;

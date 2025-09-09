import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import 'bootstrap/dist/css/bootstrap.min.css';

function SizesExample() {
    return (
        <>
            <InputGroup size="sm" className="mb-3">
                <Form.Control
                    placeholder='Input cỡ nhỏ'
                    aria-label="Small"
                    aria-describedby="inputGroup-sizing-sm"
                />
            </InputGroup>
            <br />
            <InputGroup className="mb-3">

                <Form.Control
                    placeholder='Input cỡ trung bình'
                    aria-label="Default"
                    aria-describedby="inputGroup-sizing-default"
                />
            </InputGroup>
            <br />
            <InputGroup size="lg">
                <Form.Control
                    placeholder='Input cỡ lớn'
                    aria-label="Large"
                    aria-describedby="inputGroup-sizing-sm"
                />
            </InputGroup>
        </>
    );
}

export default SizesExample;
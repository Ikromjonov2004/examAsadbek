import { Card, Heading, Text, Form, Button } from "rsuite";
import { useState } from "react";
import useProduct from "../../store/store";

const CreateProduct = () => {
  const addProduct = useProduct((state) => state.addProduct);

  const [formValue, setFormValue] = useState({
    title: "",
    description: "",
    price: ""
  });

  const [errors, setErrors] = useState({});

  const handleSubmit = () => {
    const newErrors = {};


    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const newProduct = {
      id: Date.now(),
      title: formValue.title,
      description: formValue.description,
      price: Number(formValue.price),
    };

    addProduct(newProduct);

    const oldProducts =
      JSON.parse(localStorage.getItem("products")) || [];

    const updatedProducts = [...oldProducts, newProduct];

    localStorage.setItem(
      "products",
      JSON.stringify(updatedProducts)
    );

    setErrors({});

    setFormValue({
      title: "",
      description: "",
      price: ""
    });
  };

  return (
    <div style={wrapperStyle}>
      <Card width={400} shaded size="lg">
        <Card.Header>
          <Heading level={4}>Mahsulot yaratish</Heading>
          <Text muted>Yangi product qo‘shing</Text>
        </Card.Header>

        <Card.Body>
          <Form
            fluid
            formValue={formValue}
            onChange={(val) => {
              setFormValue(val);
              setErrors({});
            }}
            onSubmit={handleSubmit}
            id="product-form"
          >
            <Form.Group>
              <Form.ControlLabel>Nomi</Form.ControlLabel>
              <Form.Control
                name="title"
              />
            </Form.Group>

            <Form.Group>
              <Form.ControlLabel>Informatsiya</Form.ControlLabel>
              <Form.Control
                name="description"
              />
            </Form.Group>

            <Form.Group>
              <Form.ControlLabel>Narxi</Form.ControlLabel>
              <Form.Control
                name="price"
                type="number"
              />
            </Form.Group>
          </Form>
        </Card.Body>

        <Card.Footer>
          <Button type="submit" form="product-form">
            Create
          </Button>
          <Button appearance="subtle">Delete</Button>
        </Card.Footer>
      </Card>
    </div>
  );
};

const wrapperStyle = {
  margin: "auto",
  width: "400px",
};


export default CreateProduct;

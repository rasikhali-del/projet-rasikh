import { useState } from 'react';
import { Button } from './components/Button';
import { Card, CardHeader, CardBody, CardFooter } from './components/Card';
import { Modal, ModalBody, ModalFooter } from './components/Modal';
import './App.css';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  return (
    <div className="app">
      <header className="app__header">
        <h1>React Components Library</h1>
        <p>A beautiful collection of reusable React components</p>
      </header>

      <main className="app__content">
        {/* Buttons Section */}
        <section className="section">
          <h2 className="section__title">Buttons</h2>
          
          <div className="component-grid">
            <div className="component-box">
              <h3>Primary Button</h3>
              <Button variant="primary">Primary</Button>
            </div>
            
            <div className="component-box">
              <h3>Secondary Button</h3>
              <Button variant="secondary">Secondary</Button>
            </div>
            
            <div className="component-box">
              <h3>Success Button</h3>
              <Button variant="success">Success</Button>
            </div>
            
            <div className="component-box">
              <h3>Danger Button</h3>
              <Button variant="danger">Danger</Button>
            </div>
            
            <div className="component-box">
              <h3>Outline Button</h3>
              <Button variant="outline">Outline</Button>
            </div>
          </div>

          <div className="component-grid">
            <div className="component-box">
              <h3>Small Button</h3>
              <Button size="sm">Small</Button>
            </div>
            
            <div className="component-box">
              <h3>Medium Button</h3>
              <Button size="md">Medium</Button>
            </div>
            
            <div className="component-box">
              <h3>Large Button</h3>
              <Button size="lg">Large</Button>
            </div>
            
            <div className="component-box">
              <h3>Full Width Button</h3>
              <Button fullWidth variant="primary">Full Width</Button>
            </div>
            
            <div className="component-box">
              <h3>Loading Button</h3>
              <Button loading variant="primary">Loading</Button>
            </div>
            
            <div className="component-box">
              <h3>Disabled Button</h3>
              <Button disabled>Disabled</Button>
            </div>
          </div>
        </section>

        {/* Cards Section */}
        <section className="section">
          <h2 className="section__title">Cards</h2>
          
          <div className="component-grid">
            <Card variant="default">
              <CardHeader>Default Card</CardHeader>
              <CardBody>
                <p>This is a default card with a border and shadow.</p>
              </CardBody>
            </Card>
            
            <Card variant="elevated">
              <CardHeader>Elevated Card</CardHeader>
              <CardBody>
                <p>This is an elevated card with a stronger shadow.</p>
              </CardBody>
            </Card>
            
            <Card variant="outlined">
              <CardHeader>Outlined Card</CardHeader>
              <CardBody>
                <p>This is an outlined card with a thicker border.</p>
              </CardBody>
            </Card>
            
            <Card variant="flat">
              <CardHeader>Flat Card</CardHeader>
              <CardBody>
                <p>This is a flat card with a subtle background.</p>
              </CardBody>
            </Card>
          </div>

          <div className="component-grid">
            <Card hoverable>
              <CardHeader>Hoverable Card</CardHeader>
              <CardBody>
                <p>Hover over this card to see the effect.</p>
              </CardBody>
            </Card>
            
            <Card clickable padding="lg">
              <CardHeader>Clickable Card</CardHeader>
              <CardBody>
                <p>This card is clickable and has large padding.</p>
              </CardBody>
            </Card>
            
            <Card padding="none">
              <img 
                src="https://via.placeholder.com/300x200"
                alt="Placeholder"
                style={{ width: '100%', borderRadius: '0.5rem 0.5rem 0 0' }}
              />
              <CardBody>
                <p style={{ padding: '1rem' }}>Card with no padding</p>
              </CardBody>
            </Card>

            <Card>
              <CardHeader>Card with Footer</CardHeader>
              <CardBody>
                <p>This card has a footer section with actions.</p>
              </CardBody>
              <CardFooter>
                <Button variant="secondary" size="sm">Cancel</Button>
                <Button variant="primary" size="sm">Submit</Button>
              </CardFooter>
            </Card>
          </div>
        </section>

        {/* Modals Section */}
        <section className="section">
          <h2 className="section__title">Modals</h2>
          
          <div className="component-grid">
            <div className="component-box">
              <Button onClick={() => setIsModalOpen(true)}>
                Open Modal
              </Button>
            </div>
            
            <div className="component-box">
              <Button onClick={() => setIsConfirmOpen(true)} variant="danger">
                Open Confirmation
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* Modal Examples */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Welcome to Modal"
        size="md"
      >
        <ModalBody>
          <p>
            This is a modal dialog. You can click outside or press Escape to close it.
          </p>
          <p>
            Modals are perfect for displaying content that requires user attention or interaction.
          </p>
        </ModalBody>
        <ModalFooter>
          <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
            Close
          </Button>
          <Button variant="primary" onClick={() => setIsModalOpen(false)}>
            Confirm
          </Button>
        </ModalFooter>
      </Modal>

      <Modal
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        title="Confirm Action"
        size="sm"
      >
        <ModalBody>
          <p>Are you sure you want to proceed with this action?</p>
        </ModalBody>
        <ModalFooter>
          <Button variant="secondary" onClick={() => setIsConfirmOpen(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={() => setIsConfirmOpen(false)}>
            Delete
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  );
}

export default App;

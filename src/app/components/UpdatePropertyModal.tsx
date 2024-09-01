import React, { useState } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import { supabase } from '../utils/supabase'; // Assuming you have a Supabase client instance

interface UpdatePropertyModalProps {
    propertyId: string;
    onClose: () => void;
}

const UpdatePropertyModal: React.FC<UpdatePropertyModalProps> = ({ propertyId, onClose }) => {
    const [propertyName, setPropertyName] = useState('');

    const handleUpdateProperty = async () => {
        try {
            // Update the property in the Supabase database
            const { error } = await supabase
                .from('properties')
                .update({ name: propertyName })
                .eq('id', propertyId);

            if (error) {
                throw new Error(error.message);
            }

            // Close the modal
            onClose();
        } catch (error) {
            console.error('Error updating property:', error);
            // Handle error
        }
    };

    return (
        <Modal show={true} onHide={onClose}>
            <Modal.Header closeButton>
                <Modal.Title>Update Property</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form.Group controlId="propertyName">
                    <Form.Label>Property Name</Form.Label>
                    <Form.Control
                        type="text"
                        value={propertyName}
                        onChange={(e) => setPropertyName(e.target.value)}
                    />
                </Form.Group>
            </Modal.Body>
            <Modal.Footer>
                <Button variant="secondary" onClick={onClose}>
                    Cancel
                </Button>
                <Button variant="primary" onClick={handleUpdateProperty}>
                    Update
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default UpdatePropertyModal;
import PropTypes from 'prop-types';

import { NetworkError } from '../../../backend';

const ErrorDialog = ({ error, onClose }) => {

    if (error == null) {
        return null;
    }

    const modalStyle = { display: 'block' };
    const message = error instanceof NetworkError ?
        'Ha ocurrido un error en la red.' : // Mensaje para error de red
        error.message;

    return (
        <div className="modal" style={modalStyle} tabIndex="-1" role="dialog">
            <div className="modal-dialog" role="document">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">
                            Error
                        </h5>
                    </div>
                    <div className="modal-body">
                        <p>{message}</p>
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn btn-primary" 
                            data-dismiss="modal" 
                            onClick={onClose}>
                            Cerrar
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );

};

ErrorDialog.propTypes = {
    error: PropTypes.object,
    onClose: PropTypes.func.isRequired
};

export default ErrorDialog;


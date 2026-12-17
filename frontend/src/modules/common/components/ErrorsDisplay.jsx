import PropTypes from "prop-types";
import { Alert } from 'react-bootstrap';

const ErrorDisplay = ({ backendErrors, handleCancelClick }) => {
    const getErrorMessage = (error) => {
        if (error.globalError?.includes("DuplicateInstanceException")) {
            return "El elemento que intentas crear ya existe. Por favor, verifica los datos e intenta de nuevo.";
        }
        if (error.globalError?.includes("IncorrectPasswordException")) {
            return "La contraseña ingresada es incorrecta. Por favor, inténtalo de nuevo.";
        }
        if (error.globalError?.includes("IncorrectLoginException")) {
            return "El nombre de usuario o contraseña no son válidos. Verifica los datos e intenta nuevamente.";
        }
        if (error.globalError?.includes("InstanceNotFoundException")) {
            return "No se ha encontrado esta instancia.";
        }
        return error.globalError || "Ocurrió un error inesperado.";
    };

    return backendErrors.globalError ? (
        <div className="mt-3">
            <Alert
                variant="warning"
                onClose={() => handleCancelClick()}
                dismissible
            >
                <Alert.Heading>Advertencia</Alert.Heading>
                <p>{getErrorMessage(backendErrors)}</p>
            </Alert>
        </div>
    ) : (
        backendErrors.fieldErrors?.map((error) => (
            <div key={error.fieldName} className="mt-3">
                <Alert
                    variant="warning"
                    onClose={() => handleCancelClick()}
                    dismissible
                >
                    <Alert.Heading>Advertencia con {error.fieldName}</Alert.Heading>
                    <p>{error.message}</p>
                </Alert>
            </div>
        ))
    );
};

ErrorDisplay.propTypes = {
    backendErrors: PropTypes.oneOfType([PropTypes.object, PropTypes.array]),
    handleCancelClick: PropTypes.func.isRequired
};

export default ErrorDisplay;

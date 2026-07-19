interface ErrorAlertProps {
    message: string;
}

export default function ErrorAlert({ message }: ErrorAlertProps) {
    if (!message) return null;

    return (
        <div className="alert alert-danger" role="alert">
            {message}
        </div>
    );
}
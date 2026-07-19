import { Participant } from "@/services/participantService";

interface ParticipantListProps {
    participants: Participant[];
}

export default function ParticipantList({ participants }: ParticipantListProps) {
    if (participants.length === 0) {
        return <p className="text-muted">No hay participantes registrados aún.</p>;
    }

    return (
        <div className="table-responsive mt-3">
            <table className="table table-striped align-middle">
                <thead>
                    <tr>
                        <th>Nombres</th>
                        <th>Apellidos</th>
                        <th>Documento</th>
                        <th>Correo</th>
                        <th>Teléfono</th>
                    </tr>
                </thead>
                <tbody>
                    {participants.map((p) => (
                        <tr key={p.id}>
                            <td>{p.nombres}</td>
                            <td>{p.apellidos}</td>
                            <td>{p.documento}</td>
                            <td>{p.correo ?? "-"}</td>
                            <td>{p.telefono ?? "-"}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
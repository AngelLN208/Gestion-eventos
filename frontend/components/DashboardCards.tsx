interface DashboardSummary {
    total_eventos: number;
    eventos_disponibles: number;
    eventos_sin_vacantes: number;
    total_participantes: number;
}

interface DashboardCardsProps {
    summary: DashboardSummary;
}

export default function DashboardCards({ summary }: DashboardCardsProps) {
    const cards = [
        { label: "Total de eventos", value: summary.total_eventos, color: "primary" },
        { label: "Eventos disponibles", value: summary.eventos_disponibles, color: "success" },
        { label: "Eventos sin vacantes", value: summary.eventos_sin_vacantes, color: "danger" },
        { label: "Total de participantes", value: summary.total_participantes, color: "info" },
    ];

    return (
        <div className="row g-3">
            {cards.map((card) => (
                <div className="col-md-3 col-sm-6" key={card.label}>
                    <div className={`card border-${card.color} h-100`}>
                        <div className="card-body text-center">
                            <h6 className="text-muted">{card.label}</h6>
                            <p className={`display-5 text-${card.color} mb-0`}>
                                {card.value}
                            </p>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
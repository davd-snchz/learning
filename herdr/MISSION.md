# Mission: Herdr para programación agéntica

## Why
David ya lleva varios agentes a mano, saltando entre terminales, y a veces les pide que deleguen en subagentes. Quiere dejar de vigilar ventanas: tener varios agentes trabajando en paralelo, en local o en remoto, y atender solo al que lo necesita.

## Success looks like
- Llevar tres o más agentes en paralelo y saber de un vistazo cuál está bloqueado, trabajando o terminado
- Cerrar la terminal o cambiar de equipo sin perder el trabajo de los agentes
- Que un agente lance a otro en un panel, le delegue una revisión o unos tests y recoja el resultado
- Atender agentes que corren en otra máquina, también desde el móvil
- Escribir un script propio que orqueste agentes con la CLI de Herdr

## Constraints
- Sin experiencia previa con multiplexores de terminal
- Linux (Arch), fish como shell, Claude Code como agente
- Primero la TUI (`herdr`); después `herdr-core` (`hc`)
- Lecciones en español

## Out of scope
- Dominar tmux o zellij
- La app de escritorio/móvil y `hc`, hasta que la TUI esté afianzada

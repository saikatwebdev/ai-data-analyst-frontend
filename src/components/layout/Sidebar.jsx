import {
    LayoutDashboard,
    BarChart3,
    Database,
    Brain,
    FileText,
} from "lucide-react"


function Sidebar(){
    return (
        <aside className="sidebar">
            <div className="sidebar-logo">
                <Brain size={24}/>
                <span>AI Analyst</span>
            </div>

            <nav>
                <a href="#overview">
                    <LayoutDashboard size={18}/>
                    Dashboard
                </a>
                <a href="#quality">
                    <Database size={18}/>
                    Dataset
                </a>
                <a href="#statistics">
                    <BarChart3 size={18}/>
                    EDA
                </a>
                <a href="#chat">
                    <Brain size={18}/>
                    AI Analyst
                </a>
                <a href="#categories">
                    <FileText size={18}/>
                    Reports
                </a>
            </nav>

        </aside>
    )
}

export default Sidebar;
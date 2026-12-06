import { useState } from "react";
import './PerfilUsuario.css';
import fotoPerfil from '../assets/fotoPerfil.jpg';

function PerfilUsuario() {
    const [usuario, setUsuario] = useState({
        nome: "Asa.",
        email: "Asa.Preta@email.com",
        foto: fotoPerfil
    });

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [activeTab, setActiveTab] = useState("posts"); // posts (作品) | history (历史)
    const [activeNav, setActiveNav] = useState("home"); // home | chat | following


    const petPosts = [
        {id:1, nome:"Cachorro", descricao:"Cachorro encontrado no parque", imagem:"https://images.unsplash.com/photo-1587300005605-6ee1c2a8b425?auto=format&fit=crop&w=500&q=60"},
        {id:2, nome:"Gato", descricao:"Gato encontrado em rua", imagem:"https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&w=500&q=60"},
    ];


    const [editForm, setEditForm] = useState({ 
        nome: usuario.nome, 
        email: usuario.email, 
        senhaAtual: "", 
        novaSenha: "", 
        confirmarSenha: "" 
    });


    const handleSalvar = (e) => {
        e.preventDefault();
        if (editForm.novaSenha || editForm.confirmarSenha) {
            if (editForm.novaSenha !== editForm.confirmarSenha) {
                return alert("As novas senhas não coincidem! (两次新密码不一致)");
            }
            if (!editForm.senhaAtual) {
                return alert("Por favor, digite sua senha atual! (请输入原密码)");
            }
            alert("Senha alterada com sucesso!");
        }
        setUsuario({ ...usuario, nome: editForm.nome, email: editForm.email });
        setIsModalOpen(false);
        alert("Perfil atualizado com sucesso!");
    };

    return (
        <div className="app-container">
            <aside className="sidebar">
                <div className="logo-area">
                    <span className="logo-icon">🐱‍👤</span>
                    <span className="logo-text">Pets Web</span>
                </div>
                <nav className="nav-menu">
                    <button className={`nav-item ${activeNav === 'home' ? 'active' : ''}`} onClick={() => setActiveNav('home')}></button>
                    <button className={`nav-item ${activeNav === 'chat' ? 'active' : ''}`} onClick={() => setActiveNav('chat')}></button>
                    <button className={`nav-item ${activeNav === 'following' ? 'active' : ''}`} onClick={() => setActiveNav('following')}></button>
                </nav>
            </aside>
            <main className="main-content">
                <header className="top-bar">
                    <h2>Meu Perfil</h2>
                    <input type="text" placeholder="Pesquisar..." className="search-bar" />
                </header>
                <section className="profile-header">
                    <img src={usuario.foto} alt="Avatar" className="profile-avatar" />
                    <div className="profile-info">
                        <div className="name-row">
                            <h1>{usuario.nome}</h1>
                            <button className="btn-edit-icon" onClick={() => setIsModalOpen(true)}>✏️</button>
                        </div>
                        <p className="user-email">{usuario.email}</p>
                    </div>
                </section>
                <nav className="profile-tabs">
                    <button className={activeTab === 'posts' ? 'active' : ''} onClick={() => setActiveTab('posts')}>posts</button>
                    <button className={activeTab === 'historico' ? 'active' : ''} onClick={() => setActiveTab('historico')}>histórico</button>
                </nav>
                <div className="content-grid">
                    
                    {activeTab === 'posts' && petPosts.map(pet => (
                        <div key={pet.id} className="pet-card">
                            <img src={pet.imagem} alt={pet.nome} />
                            <h3>{pet.nome}</h3>
                            <p>{pet.descricao}</p>
                        </div>
                    ))}
                    {activeTab === 'historico' && (
                        <div className="empty-state">ainda não há histórico de navegação</div>
                    )}
                    {activeNav === 'conversas' && (
                         <div className="empty-state">ainda não há conversas</div>
                    )}

                </div>
            </main>
            {isModalOpen && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        
                        <button className="btn-close" onClick={() => setIsModalOpen(false)}>✖</button>
                        <h2>Editar Perfil</h2>
                        <div className="avatar-edit">
                            <img src={usuario.foto} alt="Avatar" />
                            <span>{usuario.nome.charAt(0)}</span>
                        </div>
                        <form onSubmit={handleSalvar}>
                            <label>Nome</label>
                            <input 
                                type="text" 
                                value={editForm.nome} 
                                onChange={(e) => setEditForm({...editForm, nome: e.target.value})} 
                            />
                            <label>Email</label>
                            <input 
                                type="email" 
                                value={editForm.email} 
                                onChange={(e) => setEditForm({...editForm, email: e.target.value})} 
                            />
                            <hr style={{ margin: '10px 0', border: '0', borderTop: '1px solid #eee' }} />
                            <label>Trocar Senha</label>
                            <label>Nova Senha (Nova Senha)</label>
                            <input 
                                type="password" 
                                placeholder="Digite a nova senha"
                                value={editForm.novaSenha} 
                                onChange={(e) => setEditForm({...editForm, novaSenha: e.target.value})} 
                            />
                            <label>Confirmar Nova Senha (Confirmação)</label>
                            <input 
                                type="password" 
                                placeholder="Confirme a nova senha"
                                value={editForm.confirmarSenha} 
                                onChange={(e) => setEditForm({...editForm, confirmarSenha: e.target.value})} 
                            />
                            <div className="modal-actions">
                                <button type="button" className="btn-cancel" onClick={() => setIsModalOpen(false)}>Cancelar</button>
                                <button type="submit" className="btn-save">Salvar</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default PerfilUsuario;
import React, { useState } from 'react';
import { 
  Building2, ChevronRight, ChevronLeft, CheckCircle2, ShieldCheck, 
  Wallet, ListChecks, Calendar, Megaphone, AlertTriangle, ArrowRight 
} from 'lucide-react';

const STEPS = ['intro', 'how-it-works', 'what-you-need', 'form-basic', 'form-mp', 'form-event', 'success'];

function App() {
  const [stepIndex, setStepIndex] = useState(0);
  const step = STEPS[stepIndex];

  const [formData, setFormData] = useState({
    nome: '',
    cnpj: '',
    responsavel: '',
    email: '',
    telefone: '',
    temContaMP: null,
    cpfResponsavel: '',
    dataNascimento: '',
    cep: '',
    rua: '',
    numero: '',
    bairro: '',
    cidade: '',
    estado: '',
    nomeEvento: '',
    dataEvento: '',
    valorIngresso: ''
  });

  const WHATSAPP_SUPORTE = "5511999999999"; // TODO: O Leo deve alterar para o numero dele

  const nextStep = () => setStepIndex(i => Math.min(i + 1, STEPS.length - 1));
  const prevStep = () => setStepIndex(i => Math.max(i - 1, 0));

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const enviarDados = (e) => {
    e.preventDefault();
    let msg = `*Novo Organizador - EventosRCC*%0A%0A`;
    
    msg += `*--- DADOS DO ORGANIZADOR ---*%0A`;
    msg += `*Nome:* ${formData.nome}%0A`;
    msg += `*CNPJ:* ${formData.cnpj}%0A`;
    msg += `*Responsável:* ${formData.responsavel}%0A`;
    msg += `*E-mail:* ${formData.email}%0A`;
    msg += `*Telefone:* ${formData.telefone}%0A%0A`;
    
    msg += `*Possui conta Mercado Pago?* ${formData.temContaMP ? 'SIM' : 'NÃO'}%0A`;
    if (!formData.temContaMP) {
      msg += `*CPF:* ${formData.cpfResponsavel}%0A`;
      msg += `*Nascimento:* ${formData.dataNascimento}%0A`;
      msg += `*Endereço:* ${formData.rua}, ${formData.numero} - ${formData.bairro}. ${formData.cidade}/${formData.estado} - CEP: ${formData.cep}%0A`;
    }
    
    msg += `%0A*--- DADOS DO EVENTO ---*%0A`;
    msg += `*Nome do Evento:* ${formData.nomeEvento}%0A`;
    msg += `*Data:* ${formData.dataEvento}%0A`;
    msg += `*Valor:* ${formData.valorIngresso}%0A`;

    const link = `https://wa.me/${WHATSAPP_SUPORTE}?text=${msg}`;
    window.open(link, '_blank');
    nextStep();
  };

  const renderStepper = () => {
    const formSteps = ['form-basic', 'form-mp', 'form-event'];
    const currentFormIndex = formSteps.indexOf(step);
    if (currentFormIndex === -1) return null;

    return (
      <div style={{ display: 'flex', gap: '8px', marginBottom: '32px', alignItems: 'center', justifyContent: 'center' }}>
        {formSteps.map((s, idx) => (
          <React.Fragment key={s}>
            <div style={{ 
              width: '32px', height: '32px', borderRadius: '50%', 
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: idx <= currentFormIndex ? '#111' : '#e1e4e8',
              color: idx <= currentFormIndex ? '#fff' : '#666',
              fontWeight: 'bold', fontSize: '14px'
            }}>
              {idx + 1}
            </div>
            {idx < formSteps.length - 1 && (
              <div style={{ height: '2px', width: '40px', background: idx < currentFormIndex ? '#111' : '#e1e4e8' }} />
            )}
          </React.Fragment>
        ))}
      </div>
    );
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <header style={{ background: '#111', color: '#fff', padding: '20px 24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <Building2 color="#FF3D5A" />
        <h1 style={{ fontSize: '20px', fontWeight: '800' }}>Eventos<span style={{ color: '#FF3D5A' }}>RCC</span></h1>
      </header>

      <main style={{ flex: 1, padding: '40px 24px', maxWidth: '800px', margin: '0 auto', width: '100%' }}>
        
        {step === 'intro' && (
          <div className="animation-fade-in">
            <h2 style={{ fontSize: 'clamp(28px, 5vw, 36px)', lineHeight: '1.2', marginBottom: '16px', fontWeight: '800' }}>
              Bem-vindo à EventosRCC.
            </h2>
            <p style={{ fontSize: '18px', color: '#444', marginBottom: '24px', lineHeight: '1.6' }}>
              Somos o seu facilitador de fluxo de eventos. Nossa plataforma será responsável por <b>gerir todas as vendas de ingressos</b> e realizar a formalização dos mesmos.
            </p>
            
            <div className="card" style={{ padding: '24px', marginBottom: '32px', background: '#fff0f2', border: '1px solid #ffe0e5' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                <Megaphone color="#FF3D5A" />
                <h3 style={{ fontSize: '18px', color: '#cc0022' }}>Precisando de mais público?</h3>
              </div>
              <p style={{ fontSize: '15px', color: '#7a0014', lineHeight: '1.5' }}>
                Caso você precise de apoio com publicidade e tráfego para atrair mais pessoas, nós também oferecemos <b>pacotes em conjunto</b> para impulsionar o seu evento!
              </p>
            </div>

            <button className="btn btn-primary" style={{ width: '100%', fontSize: '16px', padding: '18px' }} onClick={nextStep}>
              Entender como funciona <ArrowRight size={20} />
            </button>
          </div>
        )}

        {step === 'how-it-works' && (
          <div className="animation-fade-in">
            <h2 style={{ fontSize: '28px', marginBottom: '16px', fontWeight: '800' }}>
              Como funciona o fluxo financeiro?
            </h2>
            <p style={{ fontSize: '16px', color: '#555', marginBottom: '32px', lineHeight: '1.6' }}>
              Para garantir total transparência e segurança, o valor dos ingressos vendidos cairá <b>diretamente</b> na conta Mercado Pago da sua instituição. 
            </p>

            <div className="card" style={{ padding: '24px', marginBottom: '24px', display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
              <div style={{ background: '#f0f4ff', padding: '12px', borderRadius: '12px' }}>
                <Wallet color="#2563eb" size={28} />
              </div>
              <div>
                <h3 style={{ fontSize: '18px', marginBottom: '8px' }}>Divisão Automática</h3>
                <p style={{ fontSize: '14px', color: '#666', lineHeight: '1.5' }}>
                  Nós retemos apenas a nossa taxa de serviço de <b>7,5%</b> de forma automática na hora da transação. O restante do valor vai integralmente para você no momento da venda.
                </p>
              </div>
            </div>

            <div className="card" style={{ padding: '24px', marginBottom: '40px', display: 'flex', gap: '16px', alignItems: 'flex-start', background: '#fffaf0', border: '1px solid #ffe4b5' }}>
              <div style={{ background: '#ffedd5', padding: '12px', borderRadius: '12px' }}>
                <AlertTriangle color="#ea580c" size={28} />
              </div>
              <div>
                <h3 style={{ fontSize: '18px', marginBottom: '8px', color: '#9a3412' }}>Atenção Importante</h3>
                <p style={{ fontSize: '14px', color: '#9a3412', lineHeight: '1.5' }}>
                  A conta do Mercado Pago receberá os valores em nome da instituição (que não tem fins lucrativos). <b>É de suma responsabilidade da instituição</b> apresentar o relatório de vendas junto aos órgãos competentes para não gerar impostos (municipais, estaduais ou federais). 
                  <br/><br/>
                  <i>O sistema não se responsabiliza caso ocorra a geração de impostos por falta de prestação de contas.</i>
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button className="btn btn-outline" onClick={prevStep}><ChevronLeft size={20} /> Voltar</button>
              <button className="btn btn-primary" style={{ flex: 1 }} onClick={nextStep}>
                Certo, o que eu preciso? <ArrowRight size={20} />
              </button>
            </div>
          </div>
        )}

        {step === 'what-you-need' && (
          <div className="animation-fade-in">
            <h2 style={{ fontSize: '28px', marginBottom: '16px', fontWeight: '800' }}>
              O que você precisa para começar?
            </h2>
            <p style={{ fontSize: '16px', color: '#555', marginBottom: '32px', lineHeight: '1.6' }}>
              Para configurarmos o seu painel e liberarmos suas vendas rapidamente, você precisará nos informar os seguintes dados nas próximas telas:
            </p>

            <div className="card" style={{ padding: '32px', marginBottom: '40px' }}>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ color: '#16a34a' }}><CheckCircle2 size={28} /></div>
                  <div>
                    <h4 style={{ fontSize: '16px', fontWeight: '700' }}>Dados da Diocese / Grupo</h4>
                    <span style={{ fontSize: '14px', color: '#666' }}>CNPJ, Nome e Contato do responsável.</span>
                  </div>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ color: '#16a34a' }}><CheckCircle2 size={28} /></div>
                  <div>
                    <h4 style={{ fontSize: '16px', fontWeight: '700' }}>Acesso ao Mercado Pago</h4>
                    <span style={{ fontSize: '14px', color: '#666' }}>O status da conta Mercado Pago do CNPJ (ou dados para criar uma).</span>
                  </div>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ color: '#16a34a' }}><CheckCircle2 size={28} /></div>
                  <div>
                    <h4 style={{ fontSize: '16px', fontWeight: '700' }}>Informações do Evento</h4>
                    <span style={{ fontSize: '14px', color: '#666' }}>Nome, Data e Valor do ingresso (Nós faremos a configuração pra você!).</span>
                  </div>
                </li>
              </ul>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button className="btn btn-outline" onClick={prevStep}><ChevronLeft size={20} /> Voltar</button>
              <button className="btn btn-primary" style={{ flex: 1 }} onClick={nextStep}>
                Começar Preenchimento <ArrowRight size={20} />
              </button>
            </div>
          </div>
        )}

        {/* --- FORM STEPS --- */}
        {renderStepper()}

        {step === 'form-basic' && (
          <div className="card animation-fade-in" style={{ padding: '32px' }}>
            <h2 style={{ fontSize: '24px', marginBottom: '8px' }}>Dados do Organizador</h2>
            <p style={{ fontSize: '14px', color: '#666', marginBottom: '32px' }}>Passo 1 de 3: Identificação do Grupo ou Diocese.</p>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '6px' }}>Nome da Diocese / Grupo</label>
                <input required name="nome" value={formData.nome} onChange={handleChange} className="input-field" placeholder="Ex: RCC Diocese de Maringá" />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '6px' }}>CNPJ (Instituição sem fins lucrativos)</label>
                <input required name="cnpj" value={formData.cnpj} onChange={handleChange} className="input-field" placeholder="00.000.000/0000-00" />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '6px' }}>Nome Completo do Responsável</label>
                <input required name="responsavel" value={formData.responsavel} onChange={handleChange} className="input-field" />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '6px' }}>E-mail de Contato</label>
                  <input required type="email" name="email" value={formData.email} onChange={handleChange} className="input-field" />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '6px' }}>Telefone (WhatsApp)</label>
                  <input required name="telefone" value={formData.telefone} onChange={handleChange} className="input-field" placeholder="(00) 90000-0000" />
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
                <button type="button" className="btn btn-outline" onClick={prevStep}>Voltar</button>
                <button type="button" className="btn btn-primary" style={{ flex: 1 }} onClick={nextStep} 
                  disabled={!formData.nome || !formData.cnpj || !formData.responsavel || !formData.email || !formData.telefone}>
                  Próximo <ArrowRight size={20} />
                </button>
              </div>
            </div>
          </div>
        )}

        {step === 'form-mp' && (
          <div className="card animation-fade-in" style={{ padding: '32px' }}>
            <h2 style={{ fontSize: '24px', marginBottom: '8px' }}>Mercado Pago</h2>
            <p style={{ fontSize: '14px', color: '#666', marginBottom: '32px' }}>Passo 2 de 3: Configuração da conta de recebimento.</p>

            <div style={{ margin: '0 0 20px', padding: '20px', background: '#f7f9fa', borderRadius: '12px', border: '1px solid #e1e4e8' }}>
              <label style={{ display: 'block', fontSize: '15px', fontWeight: '700', marginBottom: '12px' }}>
                Você já possui uma conta no Mercado Pago criada em nome deste CNPJ?
              </label>
              <div className="radio-group">
                <div className={`radio-card ${formData.temContaMP === true ? 'selected' : ''}`} onClick={() => setFormData({...formData, temContaMP: true})}>
                  <div className="radio-circle"></div> Sim, já possuo
                </div>
                <div className={`radio-card ${formData.temContaMP === false ? 'selected' : ''}`} onClick={() => setFormData({...formData, temContaMP: false})}>
                  <div className="radio-circle"></div> Não possuo
                </div>
              </div>

              {formData.temContaMP === true && (
                <div className="animation-fade-in" style={{ marginTop: '20px', padding: '16px', background: '#e8f7f0', color: '#166534', borderRadius: '8px', fontSize: '14px' }}>
                  <ShieldCheck size={20} style={{ marginBottom: '8px' }} /> <br/>
                  <b>Perfeito!</b> Ao finalizar o cadastro, você só precisará vincular sua conta com 1 clique no nosso painel.
                </div>
              )}

              {formData.temContaMP === false && (
                <div className="animation-fade-in" style={{ marginTop: '20px', paddingTop: '20px', borderTop: '1px solid #e1e4e8' }}>
                  <p style={{ fontSize: '13px', color: '#666', marginBottom: '16px' }}>Nossa equipe auxiliará na criação da conta para o seu CNPJ. Precisamos de alguns dados extras do representante legal:</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '4px' }}>CPF</label>
                        <input name="cpfResponsavel" value={formData.cpfResponsavel} onChange={handleChange} className="input-field" />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '4px' }}>Data Nasc.</label>
                        <input type="date" name="dataNascimento" value={formData.dataNascimento} onChange={handleChange} className="input-field" />
                      </div>
                    </div>
                    <div>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '4px' }}>CEP</label>
                      <input name="cep" value={formData.cep} onChange={handleChange} className="input-field" />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '3fr 1fr', gap: '16px' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '4px' }}>Rua</label>
                        <input name="rua" value={formData.rua} onChange={handleChange} className="input-field" />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '4px' }}>Nº</label>
                        <input name="numero" value={formData.numero} onChange={handleChange} className="input-field" />
                      </div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '4px' }}>Bairro</label>
                        <input name="bairro" value={formData.bairro} onChange={handleChange} className="input-field" />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '4px' }}>Cidade</label>
                        <input name="cidade" value={formData.cidade} onChange={handleChange} className="input-field" />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '12px', fontWeight: '600', marginBottom: '4px' }}>Estado</label>
                        <input name="estado" value={formData.estado} onChange={handleChange} className="input-field" />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
              <button type="button" className="btn btn-outline" onClick={prevStep}>Voltar</button>
              <button type="button" className="btn btn-primary" style={{ flex: 1 }} onClick={nextStep} 
                disabled={formData.temContaMP === null || (formData.temContaMP === false && (!formData.cpfResponsavel || !formData.cep))}>
                Próximo <ArrowRight size={20} />
              </button>
            </div>
          </div>
        )}

        {step === 'form-event' && (
          <div className="card animation-fade-in" style={{ padding: '32px' }}>
            <h2 style={{ fontSize: '24px', marginBottom: '8px' }}>Dados do Evento</h2>
            <p style={{ fontSize: '14px', color: '#666', marginBottom: '32px' }}>Passo 3 de 3: Diga-nos o que você vai vender. <b>Nós faremos a configuração no sistema!</b></p>
            
            <form onSubmit={enviarDados} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '6px' }}>Nome do Evento</label>
                <input required name="nomeEvento" value={formData.nomeEvento} onChange={handleChange} className="input-field" placeholder="Ex: Retiro de Carnaval 2026" />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '6px' }}>Data do Evento</label>
                  <input required type="date" name="dataEvento" value={formData.dataEvento} onChange={handleChange} className="input-field" />
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', marginBottom: '6px' }}>Valor do Ingresso (Base)</label>
                  <input required name="valorIngresso" value={formData.valorIngresso} onChange={handleChange} className="input-field" placeholder="R$ 0,00" />
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
                <button type="button" className="btn btn-outline" onClick={prevStep}>Voltar</button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1, background: '#16a34a', color: '#fff' }}
                  disabled={!formData.nomeEvento || !formData.dataEvento || !formData.valorIngresso}>
                  Enviar Tudo e Concluir <CheckCircle2 size={20} />
                </button>
              </div>
            </form>
          </div>
        )}

        {step === 'success' && (
          <div className="card animation-fade-in" style={{ padding: '40px', textAlign: 'center' }}>
            <CheckCircle2 color="#16a34a" size={64} style={{ margin: '0 auto 20px' }} />
            <h2 style={{ fontSize: '24px', marginBottom: '12px' }}>Tudo Certo!</h2>
            <p style={{ fontSize: '15px', color: '#555', lineHeight: '1.6', marginBottom: '24px' }}>
              Nossa equipe já recebeu suas informações no WhatsApp e vai configurar o seu evento.<br/>
              <b>Você não precisa se preocupar com a parte técnica!</b><br/><br/>
              Em instantes, retornaremos com o seu acesso pronto para você acompanhar as vendas e o painel financeiro.
            </p>
            <button className="btn btn-outline" onClick={() => window.location.reload()}>
              Voltar ao Início
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;

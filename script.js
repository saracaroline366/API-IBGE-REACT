const selectUf = document.getElementById('select-uf');
const selectMunicipio = document.getElementById('select-municipio');
const infoResultado = document.getElementById('info-resultado');

async function carregarEstados() {
  try {
    const res = await fetch('https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome');
    const estados = await res.json();
    selectUf.innerHTML = '<option value="">-- Escolha um Estado --</option>';
    estados.forEach((uf) => {
      const opt = document.createElement('option');
      opt.value = uf.sigla;
      opt.textContent = `${uf.nome} (${uf.sigla}) - Região ${uf.regiao.nome}`;
      selectUf.appendChild(opt);
    });
  } catch (err) {
    selectUf.innerHTML = '<option value="">Erro ao carregar estados</option>';
  }
}

selectUf.addEventListener('change', async () => {
  const uf = selectUf.value;
  infoResultado.classList.add('d-none');

  if (!uf) {
    selectMunicipio.innerHTML = '<option value="">Selecione um estado primeiro</option>';
    selectMunicipio.disabled = true;
    return;
  }

  selectMunicipio.disabled = true;
  selectMunicipio.innerHTML = '<option value="">Carregando municípios...</option>';

  try {
    const res = await fetch(`https://servicodados.ibge.gov.br/api/v1/localidades/estados/${uf}/municipios?orderBy=nome`);
    const municipios = await res.json();
    selectMunicipio.innerHTML = '<option value="">-- Escolha um Município --</option>';
    municipios.forEach((mun) => {
      const opt = document.createElement('option');
      opt.value = mun.id;
      opt.textContent = mun.nome;
      selectMunicipio.appendChild(opt);
    });
    selectMunicipio.disabled = false;
  } catch (err) {
    selectMunicipio.innerHTML = '<option value="">Erro ao carregar municípios</option>';
  }
});

selectMunicipio.addEventListener('change', () => {
  const opcao = selectMunicipio.options[selectMunicipio.selectedIndex];
  if (selectMunicipio.value) {
    infoResultado.textContent = `Município selecionado: ${opcao.textContent} - ${selectUf.value} (Código IBGE: ${selectMunicipio.value})`;
    infoResultado.classList.remove('d-none');
  } else {
    infoResultado.classList.add('d-none');
  }
});

carregarEstados();

from django.shortcuts import render


# Create your views here.
def index(request):
    return render(request, 'core/index.html')


def obrigado(request):
    return render(request, 'core/obrigado.html')